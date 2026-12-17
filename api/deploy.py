#!/usr/bin/env python3
"""まちジオポータルAPI: 索引をKVへ投入し、Workerを公開する。

使い方:
  python3 api/deploy.py index    # api/index-data/ をKVへ投入（変更分のみ）
  python3 api/deploy.py worker   # api/worker.js をWorkerへ公開
  python3 api/deploy.py all
認証: custom.cloudflare 接続（値は扱わない）。
KV無料枠の書き込み上限（1,000/日）に収めるため、index投入は
前回投入時のハッシュ記録（api/index-data/.uploaded.json）と比べて
変更があったキーだけを書く。自治体追加時は新規自治体分＋共通索引のみ。
"""
import hashlib, json, os, sys, urllib.request, urllib.error, uuid
sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request

API = "https://api.cloudflare.com/client/v4"
ACCOUNT = "3fc22fa40aa9095a5b1685fd30566ba5"
NAMESPACE = "a1d3366c98854548a74927be66a70cdc"  # machi-geo-portal-api-index
SCRIPT = "machi-geo-portal-api"
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_DIR = os.path.join(BASE, "api", "index-data")


def call(method, url, body=None, headers=None, raw=False):
    data = body
    hdrs = dict(headers or {})
    if body is not None and not isinstance(body, bytes):
        data = json.dumps(body, ensure_ascii=False).encode()
        hdrs.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
    add_surrogate_to_request(req, "custom.cloudflare", allowed_hosts=["api.cloudflare.com"])
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        print("HTTP", e.code, url, e.read().decode()[:2000], file=sys.stderr)
        raise SystemExit(1)


def upload_index():
    state_path = os.path.join(INDEX_DIR, ".uploaded.json")
    state = {}
    if os.path.exists(state_path):
        state = json.load(open(state_path, encoding="utf-8"))
    items = {}
    for name in ["meta", "municipalities", "search-index", "series"]:
        items[name] = open(os.path.join(INDEX_DIR, name + ".json"), encoding="utf-8").read()
    ds_dir = os.path.join(INDEX_DIR, "ds")
    for fn in sorted(os.listdir(ds_dir)):
        if not fn.endswith(".json"):
            continue
        key = "ds/" + fn[:-5]
        value = open(os.path.join(ds_dir, fn), encoding="utf-8").read()
        if len(value.encode()) <= 20_000_000:
            items[key] = value
        else:
            # KV値上限25MBを超える自治体（東京都等）はidハッシュで分割する
            records = json.loads(value)
            n = (len(value.encode()) + 7_999_999) // 8_000_000
            chunks = [[] for _ in range(n)]
            for rec in records:
                h = 5381
                for ch in str(rec.get("id", "")):
                    h = ((h * 33) ^ ord(ch)) & 0xFFFFFFFF
                chunks[h % n].append(rec)
            items[key] = json.dumps({"chunks": n})
            for i, chunk in enumerate(chunks):
                items[f"{key}/{i}"] = json.dumps(chunk, ensure_ascii=False)
            print(f"split {key}: {len(records)} records -> {n} chunks")
    changed = []
    for key, value in items.items():
        h = hashlib.sha256(value.encode()).hexdigest()
        if state.get(key) != h:
            changed.append((key, value, h))
    print(f"keys={len(items)} changed={len(changed)}")
    # bulk投入（1回あたり約8MBまで）
    batch, size = [], 0
    def flush(batch):
        if not batch:
            return
        call("PUT", f"{API}/accounts/{ACCOUNT}/storage/kv/namespaces/{NAMESPACE}/bulk",
             [{"key": k, "value": v} for k, v, _ in batch])
        print("uploaded", len(batch))
        for k, _, h in batch:
            state[k] = h
        json.dump(state, open(state_path, "w", encoding="utf-8"))
    for key, value, h in changed:
        if size + len(value.encode()) > 8_000_000 and batch:
            flush(batch); batch, size = [], 0
        batch.append((key, value, h)); size += len(value.encode())
    flush(batch)
    print("index upload done")


def deploy_worker():
    script = open(os.path.join(BASE, "api", "worker.js"), "rb").read()
    metadata = {
        "main_module": "worker.js",
        "compatibility_date": "2026-12-01",
        "bindings": [{"type": "kv_namespace", "name": "INDEX", "namespace_id": NAMESPACE}],
    }
    boundary = "----muse" + uuid.uuid4().hex
    parts = []
    def field(name, value, filename=None, ctype="text/plain"):
        head = f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\""
        if filename:
            head += f"; filename=\"{filename}\""
        head += f"\r\nContent-Type: {ctype}\r\n\r\n"
        parts.append(head.encode() + (value if isinstance(value, bytes) else value.encode()) + b"\r\n")
    field("metadata", json.dumps(metadata), ctype="application/json")
    field("worker.js", script, filename="worker.js", ctype="application/javascript+module")
    parts.append(f"--{boundary}--\r\n".encode())
    r = call("PUT", f"{API}/accounts/{ACCOUNT}/workers/scripts/{SCRIPT}",
             b"".join(parts),
             headers={"Content-Type": f"multipart/form-data; boundary={boundary}"})
    print("worker deployed:", json.dumps(r.get("result", {}), ensure_ascii=False)[:500])
    r = call("POST", f"{API}/accounts/{ACCOUNT}/workers/scripts/{SCRIPT}/subdomain",
             {"enabled": True})
    print("subdomain enabled:", r.get("success"), r.get("result"))


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    if what in ("index", "all"):
        upload_index()
    if what in ("worker", "all"):
        deploy_worker()

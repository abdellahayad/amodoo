import http.client

conn = http.client.HTTPConnection("localhost:8080")

payload = "[afdsaf:a]"

headers = {
    'Content-Type': "application/json",
    'Accept': "application/json"
}

conn.request("PUT", "/api/trip/invite/1", payload, headers)

res = conn.getresponse()
data = res.read()

print(data.decode("utf-8"))
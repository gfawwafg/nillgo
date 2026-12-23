# ...
[[kv_namespaces]]
binding = "KV"
id = "d53cbf5ef40941f888c75912dc24bd8b"
# ...

# ...
[observability]
enabled = false
head_sampling_rate = 1
redact_query_string = false

[observability.logs]
enabled = true
head_sampling_rate = 1
invocation_logs = true
persist = true

[observability.traces]
enabled = false
head_sampling_rate = 1
persist = true

[observability.issues]
enabled = true
# ...

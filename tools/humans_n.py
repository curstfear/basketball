import numpy as np
def normals_q(v, f):  # outward smooth normals of closed quad tubes
    n = np.zeros_like(v); c = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 3]] - v[f[:, 0]]) + np.cross(v[f[:, 3]] - v[f[:, 2]], v[f[:, 1]] - v[f[:, 2]])
    for k in range(4): np.add.at(n, f[:, k], c)
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12); return n

import json, os
import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
g = json.load(open(os.path.join(HERE, "ga_sonuclar.json")))
cases = [k for k in g if "kurali" in k]
labs = ["kuazi-izotropik [0₂/±45/90₂]", "[0₂/90₂]", "[0₂]"]
fig, ax = plt.subplots(figsize=(9, 4.5)); w = 0.2; x = np.arange(len(cases))
for i, l in enumerate(labs):
    ax.bar(x+(i-1.5)*w, [g[c]["tabanlar"][l] for c in cases], w, label=l)
ax.bar(x+1.5*w, [g[c]["lambda_opt"] for c in cases], w, label="GA optimumu (%10 kuralı ile)", color="k")
ax.set_xticks(x); ax.set_xticklabels([c.split(" | ")[0] for c in cases])
ax.set_ylabel("Burkulma yük çarpanı λ"); ax.set_title("48 katmanlı karbon/epoksi panel: dizilime göre burkulma yükü")
ax.legend(fontsize=8); ax.grid(axis="y", alpha=.3); plt.tight_layout(); plt.savefig(os.path.join(HERE, "burkulma_karsilastirma.png"), dpi=150)

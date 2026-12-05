#!/usr/bin/env sh
# Builds the ChatGPT plugin ZIP (plugin.json + mcp.json + assets) into ./akworks-chatgpt-plugin.zip. Submitting it is a separate, manual step.
set -eu
cd "$(dirname "$0")/../chatgpt"
rm -f ../akworks-chatgpt-plugin.zip
if command -v zip >/dev/null 2>&1; then zip -qr ../akworks-chatgpt-plugin.zip plugin.json mcp.json assets
else python3 -c "import zipfile,os; z=zipfile.ZipFile('../akworks-chatgpt-plugin.zip','w',zipfile.ZIP_DEFLATED); [z.write(p) for p in ['plugin.json','mcp.json']+[os.path.join('assets',f) for f in sorted(os.listdir('assets'))]]; z.close()"
fi
echo "built akworks-chatgpt-plugin.zip"

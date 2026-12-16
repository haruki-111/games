#!/bin/sh
cd "$(dirname "$0")"
{ sed '/^if(typeof module/d' sim.js; sed '/^if(typeof module/d' ai.js; cat test_body.js; } > /tmp/kassen_test.js
node /tmp/kassen_test.js "$@"

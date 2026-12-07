# Assignment 10 - How to run
Needs Node. Use json-server 0.17.4 (supports ?q= search used in Q1).

Run each in its own terminal, then open that folder's index.html:

cd q1 && npx json-server@0.17.4 --watch db.json --port 3001
cd q2 && npx json-server@0.17.4 --watch db.json --port 3002
cd q3 && npx json-server@0.17.4 --watch db.json --port 3003
cd q4 && npx json-server@0.17.4 --watch db.json --port 3004
cd q5 && npx json-server@0.17.4 --watch db.json --port 3005
cd q6 && npx json-server@0.17.4 --watch db.json --port 3006

Test failure cases: stop the server (Q2 revert + error, Q4 warning).

@echo off
cd /d "D:\Development\projectYogi\nomad-lanes"
claude --print "start" --dangerously-skip-permissions >> ".claude\logs\session.log" 2>&1

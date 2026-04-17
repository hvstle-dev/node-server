import { exec } from "child_process";

const proc = exec("npx hardhat node --hostname 0.0.0.0 --port 8545");

proc.stdout?.pipe(process.stdout);
proc.stderr?.pipe(process.stderr);

proc.on("exit", (code) => {
  process.exit(code ?? 1);
});

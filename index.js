#!/usr/bin/env node
const readline = require("readline");
const { execSync } = require("child_process");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function runCmd(cmd) {
    try {
        execSync(cmd, { stdio: "inherit" });
    } catch (e) {
        console.error("❌ Error running:", cmd);
        process.exit(1);
    }
}

console.log("🚀 Git Easy Uploader");

rl.question("👉 Press Enter to add all changes (default: git add .): ", (add) => {
    if (!add) add = ".";
    runCmd(`git add ${add}`);
    console.log("Selected Files:- ", add);

    rl.question("📝 Enter commit message: ", (message) => {
        if (!message) message = "update";
        runCmd(`git commit -m "${message}"`);

        rl.question("🌿 Enter branch (default: main): ", (branch) => {
            if (!branch) branch = "main";

            rl.question("🌐 Enter remote name (default: origin): ", (remote) => {
                if (!remote) remote = "origin";

                runCmd(`git push ${remote} ${branch}`);
                console.log("✅ Code pushed successfully!");
                rl.close();
            });
        });
    });
});

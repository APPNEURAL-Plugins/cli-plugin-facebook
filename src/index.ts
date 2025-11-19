import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "plugin-facebook",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find(cmd => cmd.name() === "tools");
    if (!toolsCmd) toolsCmd = cli.command("tools");

    let cmd = toolsCmd.commands.find(cmd => cmd.name() === "plugin-facebook");
    if (!cmd) cmd = toolsCmd.command("plugin-facebook");

    registerCommands(cmd, { prefix: "", plugin: "plugin-facebook" });
  },
};

export default plugin;

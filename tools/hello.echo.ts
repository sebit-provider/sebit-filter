type Tool = {
  meta: { name: string; description?: string; inputSchema?: any };
  call(args: any): Promise<{ content: Array<{ type: "json" | "text"; json?: any; text?: string }> }>;
};
const tool: Tool = {
  meta: { name: "hello.echo", description: "Echo back payload" },
  async call(args: any) {
    return { content: [{ type: "json", json: { ok: true, args } }] };
  }
};
export default tool;
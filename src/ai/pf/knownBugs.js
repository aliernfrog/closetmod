export default [
  {
    name: "SSL CA certificate error",
    thread: "https://discord.com/channels/752538330528481351/1032276983331180648/1032276983331180648",
    filter(_, args) {
      return args.includes("ssl") && args.includes("certificate");
    }
  }
];
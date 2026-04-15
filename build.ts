import { createNitro, build } from "nitro/builder"

const nitro = await createNitro({ preset: "node-server" })

await build(nitro)

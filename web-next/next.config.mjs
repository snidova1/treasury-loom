import path from 'node:path'
import {fileURLToPath} from 'node:url'
const root=path.dirname(fileURLToPath(import.meta.url))
/** @type {import('next').NextConfig} */
const nextConfig={turbopack:{root},outputFileTracingRoot:root,typescript:{ignoreBuildErrors:true}}
export default nextConfig

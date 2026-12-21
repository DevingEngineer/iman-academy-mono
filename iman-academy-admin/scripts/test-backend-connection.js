import axios from 'axios'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const envPath = path.resolve(__dirname, '..', '.env')

let API_URL = 'http://localhost:3000'

if (fs.existsSync(envPath)) {
	const env = fs.readFileSync(envPath, 'utf8')
	const match = env.match(/NEXT_PUBLIC_API_URL=(.*)/)

	if (match) API_URL = match[1].trim()
}

try {
	console.log('Requesting', `${API_URL}/api/courses`)

	const response = await axios.get(`${API_URL}/api/courses`, {
		timeout: 5000,
	})

	console.log('Status:', response.status)
} catch (error) {
	console.error(
		'Request failed:',
		error instanceof Error ? error.message : String(error)
	)

	process.exit(1)
}

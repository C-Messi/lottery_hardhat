import { getDrandBeaconLatestRound, DrandBeaconRound } from '../lib/drand'

async function main() {
	const info: DrandBeaconRound = await getDrandBeaconLatestRound('evmnet');
	console.log('Round Info',info);
}

main()
	.then(() => {
		process.exit(0)
	})
	.catch((error) => {
		console.error(error)
		process.exit(1)
	})
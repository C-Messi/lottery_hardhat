import { ethers } from 'hardhat'
import { bn254 } from '@kevincharm/noble-bn254-drand'
import { IPoqDrandGeneratorV2__factory } from '../typechain-types'
import { getDrandBeaconRound, DrandBeaconRound } from '../lib/drand'

async function main() {
	const [signer] = await ethers.getSigners();
	console.log("User: ", signer.address);

	if(!process.env.DRAND_GENERATOR){
		console.log("Not config env")
		return
	}

	const drandGenerator = IPoqDrandGeneratorV2__factory.connect(
		process.env.DRAND_GENERATOR as string,
		signer
	);

	let deadline = 1764851160;
	let delta = deadline - 1727521075;
	let _round = Math.trunc(delta / 3) + ((delta % 3) > 0 ? 1 : 0);

	const targetRound: DrandBeaconRound = await getDrandBeaconRound("evmnet", _round);
	console.log("Get round info successfully")

	const signature = bn254.G1.ProjectivePoint.fromHex(targetRound.signature).toAffine()
	try {
		await drandGenerator.fulfillRandomness(targetRound.round, [signature.x, signature.y])
		console.log("upload randomness successfully")
	} catch (err) {
		console.error("upload randomness error: ", err);
	}
}

main()
	.then(() => {
		process.exit(0)
	})
	.catch((error) => {
		console.error(error)
		process.exit(1)
	})

// Launch a local hardhat node before running this script using `yarn hardhat node`	
// yarn hardhat --network localhost run scripts/Mytest.ts
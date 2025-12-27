import { ethers } from 'hardhat'
import { bn254 } from '@kevincharm/noble-bn254-drand'
import { DrandBeacon__factory } from '../typechain-types'

const targetRound = {
	round: 12126146n,
	signature: '0939deedd44b633ef8a73742ed65f67b36d29c1981326ba8a52e52c851fc318b2849ad2a4e96ae320a03b3c7eba322e4100802fff59a03cfa4a89ccd24d4f4a0'
}

async function main() {
	const [signer] = await ethers.getSigners();
	console.log("User: ", signer.address);

	if(!process.env.BEACON_ADDR){
		console.log("Not config env")
		return
	}

	const beacon = DrandBeacon__factory.connect(
		process.env.BEACON_ADDR as string,
		signer
	);

	const signature = bn254.G1.ProjectivePoint.fromHex(targetRound.signature).toAffine()
	try {
		await beacon.verifyBeaconRound(targetRound.round, [signature.x, signature.y])
		console.log("Verify successfully")
	} catch (err) {
		console.error("Verifiy error: ", err);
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
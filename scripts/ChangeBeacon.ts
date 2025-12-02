import { ethers } from 'hardhat'
import { IPoqDrandGeneratorV2__factory } from '../typechain-types'

async function main() {
	const [signer] = await ethers.getSigners();
	console.log("User: ", signer.address);

	const drandGenerator = IPoqDrandGeneratorV2__factory.connect(
		"0x794D041284d01F6F9f47E10f987cB2E93141Ea20",
		signer
	);

	try {
		await drandGenerator.setDrandBeaconAddress("0xA38155406ca5897D414Dc68215292a2338C489BD");
		console.log("set beacon successfully")
	} catch (err) {
		console.error("set beacon error: ", err);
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
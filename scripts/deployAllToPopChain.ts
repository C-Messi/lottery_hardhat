import { ethers } from 'hardhat'
import { SignerWithAddress } from '@nomicfoundation/hardhat-ethers/signers'
import { PoqDrandGeneratorV2__factory,PoqLotteryV3__factory } from '../typechain-types'

async function main() {
	const chainId = await ethers.provider.getNetwork().then((network) => network.chainId)
	if (chainId !== 7257n) {
		throw new Error(`Unexpected chainid: ${chainId}`)
	}

	let deployer: SignerWithAddress
	[deployer] = await ethers.getSigners()
	console.log("deployer address: ", deployer.address)

	let operatorAddress:string = process.env.OPERATOR_ADDRESS as string;
	let treasuryAddress:string = process.env.TREASURY_ADDRESS as string;
	let injectorAddress:string = process.env.INJECTOR_ADDRESS as string;
	let drandBeaconAddress:string = process.env.BEACON_ADDR as string;

	if ( (!operatorAddress) || (!treasuryAddress) || (!injectorAddress) || (!drandBeaconAddress)){
		console.log("Not configure env")
		return
	}

	console.log("start deploying to Pop CHAIN :");

	console.log("Deploying random generator contract...")
	let randomNumberGenerator = await new PoqDrandGeneratorV2__factory(deployer).deploy()
	let randomAddr = await randomNumberGenerator.getAddress()

	console.log("Deploying PoqLotteryV3 contract...");
	let poqLottery = await new PoqLotteryV3__factory(deployer).deploy(randomAddr)
	let poqLotAddr = await poqLottery.getAddress()

	console.log("Setting operator, treasury, and injector addresses...");
	await poqLottery.setOperatorAndTreasuryAndInjectorAddresses(operatorAddress, treasuryAddress, injectorAddress)

	console.log("Setting lottery address in Random Number Generator...");
	await randomNumberGenerator.setLotteryAddress(poqLotAddr)

	console.log("Setting DrandBeacon address in Random Number Generator...");
	await randomNumberGenerator.setDrandBeaconAddress(drandBeaconAddress)

	// Log important deployment information
	console.log("Deployment completed successfully!");
	console.log("=== Deployment Information ===");
	console.log("Chain ID: %s", chainId);
	console.log("Deployer Address: %s", deployer);
	console.log("Random Number Generator V2 Address: %s", randomAddr);
	console.log("PoqLotteryV3 Address: %s", poqLotAddr);
	console.log("Operator Address: %s", operatorAddress);
	console.log("Treasury Address: %s", treasuryAddress);
	console.log("Injector Address: %s", injectorAddress);
	console.log("DrandBeacon Address: %s", drandBeaconAddress);
	console.log("==============================");
	
}

main()
	.then(() => {
		process.exit(0)
	})
	.catch((error) => {
		console.error(error)
		process.exit(1)
	})
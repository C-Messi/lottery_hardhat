import { ethers } from 'hardhat'
import { SignerWithAddress } from '@nomicfoundation/hardhat-ethers/signers'
import { bn254 } from '@kevincharm/noble-bn254-drand'
import { DrandBeacon__factory } from '../typechain-types'

const evmnet = {
	"public_key": "07e1d1d335df83fa98462005690372c643340060d205306a9aa8106b6bd0b3820557ec32c2ad488e4d4f6008f89a346f18492092ccc0d594610de2732c8b808f0095685ae3a85ba243747b1b2f426049010f6b73a0cf1d389351d5aaaa1047f6297d3a4f9749b33eb2d904c9d9ebf17224150ddd7abd7567a9bec6c74480ee0b",
	"period": 3n,
	"genesis_time": 1727521075n,
	"genesis_seed": "cd7ad2f0e0cce5d8c288f2dd016ffe7bc8dc88dbb229b3da2b6ad736490dfed6",
	"chain_hash": "04f1e9062b8a81f848fded9c12306733282b2727ecced50032187751166ec8c3",
	"scheme": "bls-bn254-unchained-on-g1",
	"beacon_id": "evmnet"
}

async function main() {
	const chainId = await ethers.provider.getNetwork().then((network) => network.chainId)
	if (chainId !== 8453n && chainId !== 84532n) {
		throw new Error(`Unexpected chainid: ${chainId}`)
	}

	let deployer: SignerWithAddress
	[deployer] = await ethers.getSigners()
	console.log("deployer address: ", deployer)

	// Beacon
	const publicKey = bn254.G2.ProjectivePoint.fromHex(evmnet.public_key).toAffine()
	const pk: [bigint, bigint, bigint, bigint] = [publicKey.x.c0, publicKey.x.c1, publicKey.y.c0, publicKey.y.c1]
	const beacon = await new DrandBeacon__factory(deployer).deploy(pk, evmnet.genesis_time, evmnet.period)

	console.log("Deploy Beacon successfully")
	console.log("beacon address: ", await beacon.getAddress());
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
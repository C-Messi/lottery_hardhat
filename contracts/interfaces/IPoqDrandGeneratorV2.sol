// SPDX-License-Identifier: MIT
pragma solidity ^0.8.4;

interface IPoqDrandGeneratorV2 {
	/**
     * @notice Set the address for the drandBeacon
     * @param _drandBeacon: address of the  drandBeacon
     */
    function setDrandBeaconAddress(address _drandBeacon) external;

    /**
     * @notice upload randomness
     */
    function fulfillRandomness(uint256 round, uint256[2] memory signature) external;
}

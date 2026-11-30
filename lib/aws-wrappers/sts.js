'use strict';

const { STSClient, AssumeRoleCommand } = require('@aws-sdk/client-sts');

module.exports = class StsWrapper {

	constructor(config) {
		this._sts = new STSClient(config);
	}

	assumeRole(params) {
		return this._sts.send(new AssumeRoleCommand(params));
	}
};

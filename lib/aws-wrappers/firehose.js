'use strict';

const { FirehoseClient, PutRecordBatchCommand } = require('@aws-sdk/client-firehose');

module.exports = class FirehoseWrapper {

	constructor(config) {
		this._firehose = new FirehoseClient(config);
	}

	putRecordBatch(records) {
		return this._firehose.send(new PutRecordBatchCommand(records));
	}
};

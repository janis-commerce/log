'use strict';

const assert = require('assert');
const sinon = require('sinon');

const { FirehoseClient, PutRecordBatchCommand } = require('@aws-sdk/client-firehose');
const { STSClient, AssumeRoleCommand } = require('@aws-sdk/client-sts');

const { Firehose, STS } = require('../lib/aws-wrappers');

describe('AWS Wrappers', () => {

	afterEach(() => {
		sinon.restore();
	});

	describe('Firehose', () => {

		it('Should send a PutRecordBatchCommand with the received records', async () => {

			const response = { FailedPutCount: 0 };

			sinon.stub(FirehoseClient.prototype, 'send').resolves(response);

			const records = {
				DeliveryStreamName: 'TraceDeliveryStreamName',
				Records: [{ Data: Buffer.from('{}') }]
			};

			const firehose = new Firehose({ region: 'us-east-1' });

			const result = await firehose.putRecordBatch(records);

			assert.deepStrictEqual(result, response);

			sinon.assert.calledOnceWithExactly(FirehoseClient.prototype.send, sinon.match.instanceOf(PutRecordBatchCommand));
			assert.deepStrictEqual(FirehoseClient.prototype.send.lastCall.args[0].input, records);
		});
	});

	describe('STS', () => {

		it('Should send an AssumeRoleCommand with the received params', async () => {

			const response = { Credentials: { AccessKeyId: 'some-access-key-id' } };

			sinon.stub(STSClient.prototype, 'send').resolves(response);

			const params = {
				RoleArn: 'TraceLogRoleArn',
				RoleSessionName: 'role-session-default-service',
				DurationSeconds: 1800
			};

			const sts = new STS({ region: 'us-east-1' });

			const result = await sts.assumeRole(params);

			assert.deepStrictEqual(result, response);

			sinon.assert.calledOnceWithExactly(STSClient.prototype.send, sinon.match.instanceOf(AssumeRoleCommand));
			assert.deepStrictEqual(STSClient.prototype.send.lastCall.args[0].input, params);
		});
	});
});

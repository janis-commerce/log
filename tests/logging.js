/* eslint-disable no-console */

'use strict';

const sinon = require('sinon');

const { internalLog, internalLogError } = require('../lib/logging');

describe('Logging', () => {

	const originalEnv = { ...process.env };

	beforeEach(() => {
		sinon.stub(console, 'log');
		sinon.stub(console, 'error');
	});

	afterEach(() => {
		process.env = { ...originalEnv };
		sinon.restore();
	});

	describe('internalLog', () => {

		it('Should not log when LOG_PACKAGE_DEBUG env var is not set', () => {

			delete process.env.LOG_PACKAGE_DEBUG;

			internalLog('some message', { some: 'data' });

			sinon.assert.notCalled(console.log);
		});

		it('Should log with the package prefix when LOG_PACKAGE_DEBUG env var is set', () => {

			process.env.LOG_PACKAGE_DEBUG = 'true';

			internalLog('some message', { some: 'data' });

			sinon.assert.calledOnceWithExactly(console.log, '[LOG PACKAGE]', 'some message', { some: 'data' });
		});
	});

	describe('internalLogError', () => {

		it('Should log the error with the package prefix', () => {

			internalLogError('some error message');

			sinon.assert.calledOnceWithExactly(console.error, '[LOG PACKAGE]', 'some error message');
		});
	});
});

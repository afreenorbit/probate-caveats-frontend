'use strict';

const initSteps = require('app/core/initSteps');
const steps = initSteps([`${__dirname}/../../app/steps/action/`, `${__dirname}/../../app/steps/ui`]);
const StartApply = steps.StartApply;
const expect = require('chai').expect;

describe('startapply/index.js', () => {
    describe('getUrl()', () => {
        it('should return the correct url', (done) => {
            const url = StartApply.constructor.getUrl();
            expect(url).to.equal('/start-apply');
            done();
        });
    });

    describe('handleGet()', () => {
        it('should return the 2026 application fee', (done) => {
            const ctxToTest = {};
            const formdata = {};
            const [ctx] = StartApply.handleGet(ctxToTest, formdata);
            expect(ctx.applicationFee).to.equal(4);
            done();
        });
    });
});

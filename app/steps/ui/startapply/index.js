const Step = require('app/core/steps/Step');
const config = require('config');

class StartApply extends Step {

    static getUrl () {
        return '/start-apply';
    }

    handleGet(ctx) {
        ctx.applicationFee = config.payment.applicationFee2026;
        return [ctx];
    }
}

module.exports = StartApply;

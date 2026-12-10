//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/create-routes/
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

router.get('/send-to-myself', (request, response) => {
    request.session.data['recipient'] = request.session.data['participantEmail']
    response.redirect('/check');
});

router.post('/remove-file', (request, response) => {
    request.session.data['template_content'] = request.session.data['template_content'].replace("((receipt.pdf))", "");
    response.redirect('/template')
});


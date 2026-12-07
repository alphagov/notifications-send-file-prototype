//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/create-routes/
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Add your routes here
router.get('/', (request, response) => {
    response.redirect('/templates');
});

router.get('/send-to-myself', (request, response) => {
    request.session.data['recipient'] = 'foo@bar.com'
    response.redirect('/check');
});

router.post('/remove-file', (request, response) => {
    if (!request.session.data['template_content']) {
        request.session.data['template_content'] = "Confirmation of your new bin order\n\n((receipt.pdf))"
    }
    request.session.data['template_content'] = request.session.data['template_content'].replace("((receipt.pdf))", "");
    response.redirect('/template')
});


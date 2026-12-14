//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/create-routes/
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

const filename = 'Invoice_David_Chan_2026_00418.pdf'
const defaultTemplateContent = `Dear Mr Chan, 

We have received your order for you new Garden Waste bin. 

Your bin will be delivered within 15 working days. 

Once your garden wheelie bin arrived, you can check the collection day. 

Place on pavement by 06:00AM of each scheduled collection. 

Do not use any bags. Place garden waste directly into the garden waste bin. The lid must be closed. 

In approximately 11 months time you will be billed for the following year’s subscription only. 

Cancellations and changes 

If you need to speak to us about your booking then call 0112 345 6789 and select option 1 then option 4 

Thanks 

Westermere Town Council 

This email was sent by Westermere Town Council. www.westermere.gov.uk

This is an automatically generated email – please do not reply to it. 

Council services: 

www.westermere.gov.uk/services 

Latest council news: 

www.westermere.gov.uk/ournews 

Consultations: 

www.westermere.gov.uk/consultations 

Privacy notice: 

www.westermere.gov.uk/privacy 

((${filename}))  
`

router.use((request, result, next) => {
    if (!request.session.data['template_content']) {
        request.session.data['template_content'] = defaultTemplateContent;
    }
    request.session.data['filename'] = filename
    next();
})

router.get('/send-to-myself', (request, response) => {
    request.session.data['recipient'] = request.session.data['participantEmail']
    response.redirect('/check');
});

router.post('/remove-file', (request, response) => {
    request.session.data['template_content'] = request.session.data['template_content'].replace('((' + filename + '))', '');
    response.redirect('/template')
});


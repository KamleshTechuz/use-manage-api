# `mailer`

> This is a mail service provider for our app. It is setup in a way that we can either send direct mails or we simply can schedule a mail. when we will enable mail scheduling, all the details and content of the mail will be stored in the database `emails` table and later the cronjob will process the mail in the background. we will also put mail templates and all the logics regarding it in this module. All the mail templates will be staying here and we will use this provider function to send mail across the app. we are using mustache.js for template rendering here. for further details, read the doc here: https://github.com/janl/mustache.js/


Whenever you want to create a new mail, you need to follow the steps below:

Create a new folder with the name of mail you are going to send inside `/packages/mailer/src/templates` directory. then create 2 files in that directory with name `index.js` and `template.html`. Then edit the index.js file as below:

```

module.exports = {
	subject: 'MAIL_SUBJECT',
	template: `${__dirname}/template.html`,
	test: {}
};

```

Then you can add values whatever you need inside this. I am taking an example of my temporarily created `registration` mail example so it looks something like this: 


```
module.exports = {
	subject: 'Hello {{firstName}} {{lastName}}!',
	template: `${__dirname}/template.html`,
	test: {
		firstName: 'Ashish',
		lastName: 'Patel',
		link: 'https://google.com'
	}
};

```
The `test` key we have used here is for our own testing purpose. I have created a route `/templates/:name` to dynamically render that template in web so that we can test the template is working fine and it's proper. so this `test` key should have all the values that template needs dynamically so that we can render a template with fake data and test.

Now you need to edit `template.html` the way you need to render html dynamically. In current case of `registration`, it is something like this:

```
<html>
    <body>
        <label>Hello {{firstName}} {{lastName}}</label>,
        <div>Your account has been created successfully.
             Please click on below link to move forward
        </div>
        <a target="_blank" href="{{link}}">Click Here</a>
    </body>
</html>

```

And now your template is ready. The next step is to register that template so that our service can know the existance of that particular template. so we will register that template inside `packages/mailer/src/templates/index.js` make sure the registered name of the template should be same as the name of it's directory. Once that's done our email template is successfully registered. and ready to be used in our app.

## Usage

direct import of `mailer` will export a mailer function which is calling the mailer class so that you can use it independantly and that's how you won't need
to create a new object of class everytime. we can either send the mail directly or can queue the mail to be sent later.

1. Send Mail

```
const mailer = require('@divorcex/mailer');

mailer().sendMail({
        to: 'ankush@techuz.com',
		from: 'Ashish ashish@techuz.com',
		template: 'registration',
		data: {
            firstName: 'Ankush',
            lastName: 'Mathur',
            link: 'https://facebook.com'
        }
})

```

Above code will send the mail directly to that user.

2. Queue Mail

Queue mail will just store the details we provide into the database and our cron will later send the mail in the background. the reason behind queue mail functionality was to prevent process from blocking time while `NodeMailer` send the mail and to move forward with further process.

Below is the example to queue the mail:

```
const mailer = require('@divorcex/mailer');

mailer().queueMail({
        to: 'ankush@techuz.com',
		from: 'Ashish ashish@techuz.com',
		template: 'registration',
		data: {
            firstName: 'Ankush',
            lastName: 'Mathur',
            link: 'https://facebook.com'
        }
})

```

You can also send/Queue the raw email without templates:


```
mailer().sendMail({
        to: 'ankush@techuz.com',
		from: 'Ashish ashish@techuz.com',
        subject: 'Raw mail example',
		text: 'Hello, this is a raw email'
})

OR

mailer().queueMail({
        to: 'ankush@techuz.com',
		from: 'Ashish ashish@techuz.com',
        subject: 'Raw mail example',
		text: 'Hello, this is a raw email'
})

```
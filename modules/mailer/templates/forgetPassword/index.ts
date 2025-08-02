const filePath = __dirname;
const updatedFilePath = filePath.replace('/lib/', '/src/');

export const forgetPassword = {
  subject: 'Hello {{fname}} {{lname}}!',
  template: `${updatedFilePath}/template.html`
};
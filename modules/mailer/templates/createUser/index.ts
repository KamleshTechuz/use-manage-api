const filePath = __dirname;
const updatedFilePath = filePath.replace('/lib/', '/src/');

export const createUser = {
    subject: 'Hello {{name}}!',
    template: `${updatedFilePath}/template.html`
};
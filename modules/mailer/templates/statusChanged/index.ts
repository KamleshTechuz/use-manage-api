const filePath = __dirname;
const updatedFilePath = filePath.replace('/lib/', '/src/');

export const statusChanged = {
    subject: 'Hello {{username}}!',
    template: `${updatedFilePath}/template.html`,
};

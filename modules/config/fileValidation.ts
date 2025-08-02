import { commonResponse, constant } from '@divorcex/config';

export const validateFileSize = (file, arrayOfAllowedFiles = []) => {
    if (file) {
        const allowedFileSize = constant.allowedFileSize;
        const fileExtension = `.${file.originalname.slice(
            ((file.originalname.lastIndexOf('.') - 1) >>> 0) + 2
        )}`;
        if (file && ((file.size / (1000000)) > allowedFileSize)) {
            throw commonResponse.INVALID_FILE_SIZE;
        }
        if (arrayOfAllowedFiles.length && !arrayOfAllowedFiles.includes(fileExtension)) {
            throw commonResponse.INVALID_FILE_FORMAT;
        }
        else return true;
    } else {
        return true;
    }
};
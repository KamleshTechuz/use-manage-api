import { log } from '@divorcex/logger';
import { User, Verification } from '@divorcex/db';
import { jwt, password as passwordHelper, customToken } from '@divorcex/tokens';
import {
  commonResponse,
  generateRandom,
  constant,
  StorageService,
} from '@divorcex/config';

const updateProfile = async (user, body, file) => {
  try {
    const userData = {...body, image_url: body.avatar};

    if(file) {
      const bucketName = process.env.STORAGE_BUCKET_NAME;
      const storageService = new StorageService();

      const uploadedFile = await storageService.uploadSingle(file, bucketName);
      userData.image_url = uploadedFile.filePath;
      if(!!user.image_url) {
        await storageService.deleteFile(user.image_url, bucketName);
      }
    }

    delete userData.avatar;
    const updatedUser = await User.query().select(['name', 'email', 'image_url']).patchAndFetchById(user.id, userData);
     return {
      name: updatedUser.name,
      email: updatedUser.email,
      image_url: updatedUser.image_url,
     };
  } catch (error) {
    log.error('updateProfile Catch: ', error);
    throw commonResponse.SOMETHING_WENT_WRONG;
  }
}

const updatePass = async (user, newPassword) => {
  try {
    const encrypted = passwordHelper.encryptPassword(newPassword);

    await User.query().patchAndFetchById(user.id, { password: encrypted });

    return true;
  } catch (error) {
    log.error('updatePass Catch: ', error);
    throw commonResponse.SOMETHING_WENT_WRONG;
  }
}

export default {
  updateProfile, updatePass,
};

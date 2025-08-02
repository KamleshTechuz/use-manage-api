import { log } from '@divorcex/logger';
import { User, Verification } from '@divorcex/db';
import { jwt, password as passwordHelper, customToken } from '@divorcex/tokens';
import { commonResponse, StorageService } from '@divorcex/config';

const updateProfile = async (query, user) => {
  try {

    let { page = 1, limit = 10 }: any = query;
    let total: number = 0, pages: number = 0;
    if (page < 1) page = 1;

    const userData = await User.query()
      .whereNot('id', user.id)
      .andWhere(builder => {
        if (!query.search) return;

        builder
          .orWhereRaw('lower(name) like ?', [`%${query.search.toLowerCase()}%`])
          .orWhereRaw('lower(email) like ?', [`%${query.search.toLowerCase()}%`])
      })
      .orderBy('created_at', 'DESC')
      .page(page - 1, limit);


    total = userData.total;
    pages = Math.ceil(userData.total / limit)

    return { result: userData.results, total, pages };
  } catch (error) {
    log.error('updatePass Catch: ', error);
    throw commonResponse.SOMETHING_WENT_WRONG;
  }
}

const deleteUser = async (user_id) => {
  try {

    const user = await User.query().findById(user_id);

    const bucketName = process.env.STORAGE_BUCKET_NAME;
    const storageService = new StorageService();

    if (!!user.image_url) {
      await storageService.deleteFile(user.image_url, bucketName);
    }

    await User.query().deleteById(user_id);

    return true;
  } catch (error) {
    log.error('deleteUser Catch: ', error);
    throw commonResponse.SOMETHING_WENT_WRONG;
  }
}

export default {
  updateProfile, deleteUser
};

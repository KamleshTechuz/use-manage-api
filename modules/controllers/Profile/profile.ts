import { log } from '@divorcex/logger';
import { profileService } from '@divorcex/services';
import { Request, Response } from 'express';
import { constant, validateFileSize } from '@divorcex/config';

const updateProfile = async (req: Request, res: Response) => {
    try {
        const { body, pre: { user }, file } = req;
        validateFileSize(file, constant.allowedFiles);
        const profileDetails = await profileService.updateProfile(user, body, file);
        return res.withData(profileDetails, 'PROFILE_UPDATED', 200);
    } catch (error) {
        log.error(error);
        return res.withError(error);
    }
};

const updatePassword = async (req: Request, res: Response) => {
    try {
        const { body, user } = req;
        await profileService.updatePass(user, body.newPassword);
        return res.withData(true, 'PASS_UPDATED', 200);
    } catch (error) {
        log.error(error);
        return res.withError(error);
    }
};

export default {
    updateProfile, updatePassword
};

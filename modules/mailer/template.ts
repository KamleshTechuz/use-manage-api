import express, { Request, Response } from 'express';
import Bluebird from 'bluebird';
import Mailer from './Mailer';
import { ContentType } from './type';

const router = express.Router();

const contentCombiner = ({ subject, html }: ContentType) => {
  return `
		<div> SUBJECT: ${subject} </div>
		<div style="margin-bottom: 30px;">HTML:</div>
		${html}
	`;
};

router.get('/template/:name', async (req: Request, res: Response) => {
  const { params } = req;
  const mailer = new Mailer();

  try {
    const context = await new Bluebird(
      (response: (data: unknown) => void, reject: (data: unknown) => void) => {
        mailer.renderMail(params.name, response, reject);
      }
    );

    const responseData = contentCombiner(context as ContentType);

    return res.send(responseData);
  } catch (err) {
    return res.send('Invalid template');
  }
});

export default router;

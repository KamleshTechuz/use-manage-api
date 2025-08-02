import moment from "moment";
const logoUrl = `${process.env.MINIO_BASE_URL}/common/logo.png`
const serveYear = moment().year();

export const head = `<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<meta name="viewport" content="width=device-width; initial-scale=1.0; maximum-scale=1.0;">
<title>DivorceX</title>
<link
    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@800&family=Roboto:wght@400;500;700&display=swap"
    rel="stylesheet">

<style type="text/css">
    html {
        width: 100%;
    }

    body {
        margin: 20px;
        padding: 0;
        font-family: 'Roboto';
    }
</style>
</head>`;


export const header = `<tr>
<td style="padding: 44px 25px 25px 25px;" align="center" valign="middle">
  <a href="#" style="text-decoration:none;text-align: left;" target="_blank">
    <img border="0" src=${logoUrl} style="width:100%;max-width:80px;height:auto;display:block" width="80">
  </a>
</td>
</tr>
<tr>
<td style="padding: 10px 25px;">
  <span style="background-color:#000; width: 30px; height: 4px;display: block;"></span>
</td>
</tr>`;


export const footer = `<tr>
<td style="padding: 0 25px; margin:0 0 10px 0; display: block;" align="center" valign="top">
    <p
        style="color:#000;font-family: 'Roboto';font-style: normal;font-weight: 400;font-size:14px;line-height:24px;letter-spacing:normal;text-align:left;padding:0;margin:0">
        Thanks,
        <span style="display: block;font-weight: 500;">DivorceX.AI</span>
    </p>
</td>
</tr>
<tr>
<td style="border-top: 1px solid #DDDDDD;" align="center" valign="top">
    <table border="0" cellpadding="0" cellspacing="0" width="100%">
        <tbody>
            <tr>
                <td style="padding: 27px 25px 30px 25px;">
                    <p
                        style="color:#424242;font-family: 'Roboto';font-style: normal;font-weight: 400;font-size:12px;line-height:14px;letter-spacing:normal;text-transform:none;text-align:center;padding:0;margin:0">
                        @${serveYear}
                        <a href="#" title="DivorceX"
                            style="color:#424242;font-family: 'Roboto';font-style: normal;font-weight: 400;font-size:12px;line-height:14px;letter-spacing:normal;text-transform:none;text-decoration: none;">
                            DivorceX.AI
                        </a>
                        All rights reserved.
                    </p>
                </td>
            </tr>
        </tbody>
    </table>
</td>
</tr>`;
import { ServerResponse } from 'http';

export type ExcelData = {
    data: unknown[],
    worksheetName: string,
    res: ServerResponse
}

export type File = {
    path: string
}

export type CeaResponse = {
    result: {
        records: object[]
    }
}
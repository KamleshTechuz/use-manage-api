export const UNAUTHENTICATED = {
  status: 401,
  message: 'Please login to continue.',
};

export const TOKEN_EXPIRED = {
  status: 401,
  message: 'TOKEN_EXPIRED',
};

export const INVALID_FILE_SIZE = {
  status: 413,
  message: 'Invalid file size.',
}

export const INVALID_FILE_FORMAT = {
  status: 415,
  message: 'Invalid file format.',
}

export const SOMETHING_WENT_WRONG = {
  status: 400,
  message: 'SOMETHING_WENT_WRONG',
};

export const INVALID_CREDENTIALS = {
  status: 400,
  message: 'INVALID_CREDENTIALS',
};

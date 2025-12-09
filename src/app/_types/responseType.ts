type successResponseType<T>= {
  status: true;
  data?: T;
  message: string;
};

type errorResponseType = {
  status: false;
  error: String;
};

export type ResponseType<T> = successResponseType<T> | errorResponseType;
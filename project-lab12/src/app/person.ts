export interface Person {
  id?: number;
  firstName?: string;
  lastName?: string;
  age?: number;
  address: {
    city?: string;
    street?: string;
    postCode?: string;
  };
}

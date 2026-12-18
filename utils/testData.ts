import fs from 'fs';
import path from 'path';
import { XMLParser } from 'fast-xml-parser';
import products from '../data/products.json';

export interface TestUser {
  name: string;
  email: string;
  password: string;
  title: string;
  birth_date: string;
  birth_month: string;
  birth_year: string;
  firstname: string;
  lastname: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
}

interface XmlUser extends Omit<TestUser, 'email'> {}

const xmlPath = path.resolve(process.cwd(), 'data/users.xml');
const xmlText = fs.readFileSync(xmlPath, 'utf-8');
const parsed = new XMLParser().parse(xmlText);
const xmlUser = parsed.testUsers.user as XmlUser;

export function createUniqueUser(workerIndex: number, testId: string): TestUser {
  const safeId = testId.replace(/[^a-zA-Z0-9]/g, '').slice(-8);
  return {
    ...xmlUser,
    email: `pw_${Date.now()}_${workerIndex}_${safeId}@example.com`
  };
}

export const testData = products;
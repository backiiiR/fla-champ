import { Injectable } from '@nestjs/common';
import { Options, argon2id, hash, needsRehash, verify } from 'argon2';
/**
 * Service for hashing and verifying passwords using argon2id algorithm.
 */
@Injectable()
export default class PasswordService {
  private readonly OPTIONS: Options & { raw: false } = {
    type: argon2id,
    version: 19,
    raw: false,
    hashLength: 32,
    timeCost: 3,
    memoryCost: 65536,
    parallelism: 4,
    saltLength: 16,
  };

  /**
   * Hashes a plain password.
   * @param plain - The plain password to hash.
   * @returns A promise that resolves to the hashed password.
   */
  public async hashPassword(plain: string | Buffer): Promise<string> {
    try {
      return await hash(plain, this.OPTIONS);
    } catch (error) {
      console.warn(error);
      return '';
    }
  }

  /**
   * Verifies a plain password against a hashed password.
   * @param plain - The plain password to verify.
   * @param hash - The hashed password to verify against.
   * @returns A promise that resolves to a boolean indicating if the password is valid. > true = valid
   */
  public async verifyPassword(plain: string | Buffer, hash: string): Promise<boolean> {
    try {
      return await verify(hash, plain, this.OPTIONS);
    } catch (error) {
      console.warn(error);
      return false;
    }
  }

  /**
   * Checks if a password needs to be rehashed.
   * A password needs to be rehashed if it does not match the hashing options.
   * @param hash - The hashed password to check.
   * @returns A promise that resolves to a boolean indicating if the password needs to be rehashed. > true = needs rehash
   */
  public async checkPasswordHash(hash: string): Promise<boolean> {
    try {
      return await needsRehash(hash, this.OPTIONS);
    } catch (error) {
      console.warn(error);
      return true;
    }
  }
}

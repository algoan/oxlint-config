/**
 * Holds a value.
 */
export class Box {
  public value: any = 2;

  /**
   * Logs the value.
   */
  log() {
    console.log(this.value == 3);
  }
}

/**
 * Resolves later.
 */
const later = async (): Promise<number> => Promise.resolve(1);

later();

export var flag = 'a';

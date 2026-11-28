import { errorMessage } from './errorMessage';

const err = (detail) => ({ response: { data: { detail } } });

test('passes a text detail through', () => {
  expect(errorMessage(err('Bad URL'), 'Failed')).toBe('Bad URL');
});

test('turns a validation error list into text', () => {
  const detail = [{ type: 'enum', loc: ['body', 'user'], msg: "Input should be 'Madhav'", input: 'X' }];
  expect(errorMessage(err(detail), 'Failed')).toBe("Failed: user: Input should be 'Madhav'");
});

test('always returns a string', () => {
  [undefined, null, {}, err(undefined), err({ a: 1 }), err([]), err([{}])].forEach((e) =>
    expect(errorMessage(e, 'Failed')).toBe('Failed')
  );
});

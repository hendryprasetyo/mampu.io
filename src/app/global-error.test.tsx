import GlobalError from "./global-error";

jest.mock("next/error", () => ({
  __esModule: true,

  default: ({ statusCode }: { statusCode: number }) => (
    <div>Error Status: {statusCode}</div>
  ),
}));

describe("GlobalError", () => {
  it("should render error UI", () => {
    const ui = GlobalError();

    expect(ui).toBeDefined();
  });

  it("should match snapshot", () => {
    const ui = GlobalError();

    expect(ui).toMatchSnapshot();
  });
});

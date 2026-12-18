/**
 * Supported ISO 3166-1 alpha-2 country codes.
 */
export type CountryCode =
  'NL' | 'DE' | 'BE' | 'AT' | 'DK' | 'CH' | 'LU' | 'FR' | 'ES' | 'GB' | 'IT' | (string & {});

/**
 * Supported language codes for address labels.
 */
export type LanguageCode = 'nl' | 'fr' | 'de' | (string & {});

/**
 * The ordering applied to mixed city and street suggestions.
 */
export type SortOrder = 'relevance' | 'distance';

/**
 * The current step in the address inference process.
 * - `empty`: No input yet.
 * - `mixed`: User is prompted to choose between cities and streets.
 * - `street`: User is selecting a street.
 * - `city`: User is selecting a city.
 * - `postcode`: User is entering a postcode.
 * - `street_number`: User is entering a street number.
 * - `street_number_first`: Specialized mode where number is entered before street.
 * - `addition`: Selecting a street number addition (e.g., 'A', 'III').
 * - `direct`: Direct address hit (often via postcode).
 * - `final`: A complete, valid address has been identified.
 */
export type Stage =
  | 'empty'
  | 'mixed'
  | 'street'
  | 'city'
  | 'postcode'
  | 'street_number'
  | 'street_number_first'
  | 'addition'
  | 'direct'
  | 'final';

/**
 * The standardized address object returned upon a successful final selection.
 */
export interface AddressValue {
  /** The name of the street. */
  street: string;
  /** The name of the city/locality. */
  city: string;
  /** Latitude of the address location. */
  lat?: number | null;
  /** Longitude of the address location. */
  lng?: number | null;
  /** The street number. */
  street_number?: string | number;
  /** The postal code. */
  postcode?: string;
  /** The street number addition or suffix. */
  addition?: string | null;
  /** Allow for extra fields if API expands. */
  [key: string]: unknown;
}

/**
 * A single item in the suggestion list.
 */
export interface InferResult {
  /** The text to display in the UI (e.g. "Main Street"). */
  label: string;
  /** The actual address data.
   * Only present if this result completes an address or represents a specific entity.
   */
  value?: AddressValue | string;
  /** Secondary information (e.g. city name when suggesting a street). */
  subtitle?: string | null;
  /** Number of underlying results found for this suggestion. */
  count?: number | string;
  /** False for close (fuzzy) matches that top up the exact matches. */
  exact?: boolean;
  /** The lowercase name the fuzzy pass matched, for close matches. */
  matched_value?: string | null;
  /** 0-based query positions that differ from the match, for close matches. */
  diff_positions?: number[] | null;
}

/**
 * The complete UI state managed by InferCore.
 */
export interface InferState {
  /** The current text value of the search input. */
  query: string;
  /** The current logical stage of the address lookup. */
  stage: Stage | null;
  /** List of city suggestions (used in `mixed` stage). */
  cities: InferResult[];
  /** List of street suggestions (used in `mixed` stage). */
  streets: InferResult[];
  /** General list of suggestions for the current stage. */
  suggestions: InferResult[];
  /** Flag indicating if the current selection is a complete, valid address. */
  isValid: boolean;
  /** The complete address object if valid, otherwise null. */
  value: AddressValue | null;
  /** Flag indicating if the last API request failed. */
  isError: boolean;
  /** Flag indicating if a network request is currently in progress. */
  isLoading: boolean;
  /** Flag indicating if more results are available to load. */
  hasMore: boolean;
  /**
   * The index of the currently highlighted suggestion.
   * - `0` to `n`: An item is highlighted via keyboard navigation.
   * - `-1`: No item is highlighted.
   */
  selectedSuggestionIndex: number;
}

/**
 * Custom fetch implementation, compatible with the Web Fetch API.
 * Useful for Node.js environments or proxying requests.
 */
export type Fetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

/**
 * Configuration options for the Infer engine.
 */
export interface InferConfig {
  /**
   * Your Pro6PP Authorization Key.
   * Optional if using a proxy.
   */
  authKey?: string;
  /**
   * The country to perform address lookups in.
   */
  country: CountryCode;
  /**
   * * If provided, this URL is used as the API endpoint. The query params are appended,
   *   including `country` in lowercase.
   * * If not provided, the SDK defaults to 'https://api.pro6pp.nl/v2/infer/{country}'.
   */
  apiUrl?: string;

  /**
   * Custom fetch implementation for network requests.
   * @default globalThis.fetch
   */
  fetcher?: Fetcher;
  /**
   * Number of suggestions to request per batch, at most 1000. `0` uses the default.
   * @default 20
   */
  limit?: number;
  /**
   * The delay in milliseconds before performing the API search.
   * Note: A lower bound of 50ms is enforced to protect API stability.
   * @default 150
   */
  debounceMs?: number;
  /**
   * Maximum number of retry attempts after a network error or a 5xx or 429 response.
   * Valid range: 0 to 10.
   * @default 0
   */
  maxRetries?: number;
  /**
   * Language code for response labels.
   * Affects the language of returned address labels.
   * Only applicable for BE country code.
   */
  language?: LanguageCode;
  /**
   * Sort mixed city and street suggestions by relevance or distance.
   * Distance sorting requires the Infer Extended (`infer::location`) capability. It measures
   * from `lat` and `lng` when provided, otherwise from the approximate location of the request
   * IP, and sorts by relevance when neither is available.
   * @default 'relevance'
   */
  sort?: SortOrder;
  /**
   * Latitude of the origin used for distance sorting, sent only when `sort` is `'distance'`.
   * When provided, `lng` must also be provided.
   */
  lat?: number;
  /**
   * Longitude of the origin used for distance sorting, sent only when `sort` is `'distance'`.
   * When provided, `lat` must also be provided.
   */
  lng?: number;
  /**
   * Callback triggered whenever the internal state (suggestions, loading status, etc.) updates.
   */
  onStateChange?: (state: InferState) => void;
  /**
   * Callback triggered when an address selection completes or is cleared.
   * Receives the `AddressValue` of the selected address, or its label as a `string` when the
   * selection has no structured value. Receives `null` when the user edits a completed selection.
   * Partial selections, such as a city or street, do not trigger it.
   */
  onSelect?: (selection: AddressValue | string | null) => void;
}

/**
 * Represents a segment of text that should be highlighted or left plain.
 */
export interface HighlightSegment {
  /** The text of the segment. */
  text: string;
  /** True if the segment matches the query. */
  match: boolean;
}

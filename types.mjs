/**
 * @import {
 *   PURLTypeInfo,
 *   PURLTypesData,
 *   PURLRegistryConfig,
 *   NamespaceRequirement,
 * } from './types.mjs'
 */

import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {PURLTypesData} */
const purlTypesData = require('./vendor/purl-spec/purl-types.json');

const { fromEntries } = Object;

/**
 * Additional types not yet in the official purl-types.json.
 * These will be merged with the official types.
 * @type {Record<string, import('./types.mjs').PURLTypeRawInfo>}
 */
const additionalTypes = {
	__proto__: null,
	// See https://github.com/package-url/purl-spec/pull/522 (merged 2026-04-03).
	'chrome-extension': {
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		default_registry: 'https://chromewebstore.google.com',
		description: 'Chrome Web Store browser extensions',
		examples: [
			'pkg:chrome-extension/cjpalhdlnbpafiamejdnhcphjbkeiagm',
			'pkg:chrome-extension/nkbihfbeogaeaoehlefnkodbefgpgknn@11.16.16',
			'pkg:chrome-extension/gighmmpiobklfepjocnamgkkbiglidom@6.4.0',
		],
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		namespace_requirement: 'prohibited',
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		registry_config: {
			// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
			base_url: 'https://chromewebstore.google.com/detail',
			components: {
				namespace: false,
				// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
				version_in_url: false,
			},
			// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
			reverse_regex: '^https://chromewebstore\\.google\\.com/detail/(?:[^/]+/)?([^/?#]+)',
			// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
			uri_template: 'https://chromewebstore.google.com/detail/{name}',
		},
	},
	// See https://github.com/package-url/purl-spec/pull/823 (merged 2026-07-22).
	git: {
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		default_registry: null,
		description: 'Git-based source packages',
		examples: [
			'pkg:git/codeberg.org/forgejo/forgejo@a72d2c07cfca03b55371089de6aa230d8c951fa0#options/locale_readme.md',
			'pkg:git/cygwin.com/cgit/newlib-cygwin@6d049c54c3314da31d9ffac133a6a2f2dfecaac2',
			'pkg:git/projects.blender.org/blender/blender.git',
			'pkg:git/gitlab.gnome.org/GNOME/adwaita-fonts',
		],
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		namespace_requirement: 'required',
	},
	// See https://github.com/package-url/purl-spec/pull/877 (merged 2026-12-23).
	nix: {
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		default_registry: 'https://github.com/NixOS/nixpkgs',
		description: 'Nix Packages',
		examples: [
			'pkg:nix/nixpkgs/haskellPackages._3d-graphics-examples@0.0.0.2',
			'pkg:nix/nixpkgs/imlib2@1.12.6?commit=49a4bd0573c376468dd7996ddb6f9fa31d8c4d97',
			'pkg:nix/nixpkgs/imlib2@1.12.6?commit=49a4bd0573c376468dd7996ddb6f9fa31d8c4d97&system=x86_64-linux&output=dev',
			'pkg:nix/nixpkgs/ripgrep@14.1.0?flakeref=github:NixOS%2Fnixpkgs%2Fnixos-unstable',
			'pkg:nix/hyprland/hyprland?flakeref=github:hyprwm%2FHyprland&system=x86_64-linux&output=out',
		],
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		namespace_requirement: 'required',
	},
	// See https://github.com/package-url/purl-spec/pull/898 (merged 2026-12-17).
	spack: {
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		default_registry: 'https://github.com/spack/spack-packages',
		description: 'spack packages',
		examples: [
			'pkg:spack/builtin/zlib@1.3.2',
			'pkg:spack/mynamespace/gmake@4.4.1?daghash=os2kltnpbfyz7yxpdaoxtbzocsp223q3',
		],
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		namespace_requirement: 'required',
	},
	// See https://github.com/package-url/purl-spec/pull/1013 (merged 2026-12-11).
	virtual: {
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		default_registry: null,
		description: 'Virtual packages represent abstract requirements that can be satisfied by one or more concrete packages',
		examples: [
			'pkg:virtual/compiler/c',
			'pkg:virtual/compiler/c@1999',
			'pkg:virtual/compiler/c-sharp',
			'pkg:virtual/compiler/c-plus-plus',
			'pkg:virtual/compiler/c-plus-plus@2014',
			'pkg:virtual/compiler/fortran',
			'pkg:virtual/compiler/rust',
			'pkg:virtual/compiler/zig',
			'pkg:virtual/interface/blas',
			'pkg:virtual/interface/lapack',
			'pkg:virtual/interface/mpi',
			'pkg:virtual/interface/openmp',
			'pkg:virtual/interface/openmp@4.5',
		],
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		namespace_requirement: 'required',
	},
	// See https://github.com/package-url/purl-spec/pull/673 (merged 2026-01-29).
	'vscode-extension': {
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		default_registry: 'https://marketplace.visualstudio.com',
		description: 'Visual Studio Code extensions distributed via the VS Code Marketplace or alternative registries like OpenVSX',
		examples: [
			'pkg:vscode-extension/ms-python/python@2024.0.1',
			'pkg:vscode-extension/esbenp/prettier-vscode@10.1.0',
			'pkg:vscode-extension/dbaeumer/vscode-eslint@2.4.2',
		],
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		namespace_requirement: 'required',
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		registry_config: {
			// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
			base_url: 'https://marketplace.visualstudio.com/items',
			components: {
				namespace: true,
				// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
				namespace_required: true,
				// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
				version_in_url: false,
			},
			// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
			reverse_regex: '^https://marketplace\\.visualstudio\\.com/items\\?itemName=([^./?#]+)\\.([^/?#]+)',
			// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
			uri_template: 'https://marketplace.visualstudio.com/items?itemName={namespace}.{name}',
		},
	},
};

/** @type {Record<string, import('./types.mjs').PURLTypeRawInfo>} */
const allTypes = {
	__proto__: null,
	...purlTypesData.types,
	...additionalTypes,
};

/**
 * The version of the purl-types specification.
 * @type {string}
 */
export const specVersion = purlTypesData.version;

/**
 * The source URL of the purl-types specification.
 * @type {string}
 */
export const specSource = purlTypesData.source;

/**
 * The last updated date of the purl-types specification.
 * @type {string}
 */
export const specLastUpdated = purlTypesData.last_updated;

/**
 * List of all known PURL types (official specification plus additional types).
 * @type {string[]}
 */
export const knownTypes = Object.keys(allTypes).toSorted();

/**
 * Check if a type is a known/official PURL type.
 * @param {string} type - The type to check
 * @returns {boolean} True if the type is known
 */
export function isKnownType(type) {
	return typeof type === 'string' && type in allTypes;
}

/**
 * Get information about a specific PURL type.
 * @param {string} type - The type to get info for
 * @returns {PURLTypeInfo | null} Type information or null if unknown
 */
export function getTypeInfo(type) {
	if (!isKnownType(type)) {
		return null;
	}
	const { [type]: info } = allTypes;
	return {
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		default_registry: info.default_registry ?? null,
		description: info.description,
		examples: info.examples,
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		namespace_requirement: info.namespace_requirement ?? null,
		// eslint-disable-next-line camelcase -- purl-types.json uses snake_case
		registry_config: info.registry_config ?? null,
	};
}

/**
 * Get the description for a PURL type.
 * @param {string} type - The type
 * @returns {string | null} Description or null if unknown type
 */
export function getTypeDescription(type) {
	return getTypeInfo(type)?.description ?? null;
}

/**
 * Get the default registry URL for a PURL type.
 * @param {string} type - The type
 * @returns {string | null} Default registry URL or null
 */
export function getDefaultRegistry(type) {
	return getTypeInfo(type)?.default_registry ?? null;
}

/**
 * Get the namespace requirement for a PURL type.
 * @param {string} type - The type
 * @returns {NamespaceRequirement | null} Namespace requirement or null if unknown/unspecified
 */
export function getNsRequirement(type) {
	return getTypeInfo(type)?.namespace_requirement ?? null;
}

/**
 * Check if a PURL type requires a namespace.
 * @param {string} type - The type
 * @returns {boolean} True if namespace is required
 */
export function requiresNamespace(type) {
	return getNsRequirement(type) === 'required';
}

/**
 * Check if a PURL type prohibits a namespace.
 * @param {string} type - The type
 * @returns {boolean} True if namespace is prohibited
 */
export function prohibitsNamespace(type) {
	return getNsRequirement(type) === 'prohibited';
}

/**
 * Get example PURLs for a type.
 * @param {string} type - The type
 * @returns {string[] | null} Array of example PURL strings or null if unknown type
 */
export function getExamples(type) {
	return getTypeInfo(type)?.examples ?? null;
}

/**
 * Get the registry configuration for a PURL type.
 * @param {string} type - The type
 * @returns {PURLRegistryConfig | null} Registry configuration or null
 */
export function getRegistryConfig(type) {
	return getTypeInfo(type)?.registry_config ?? null;
}

/**
 * Get all types that have registry configurations.
 * @returns {string[]} Array of type names with registry configs
 */
export function regConfigTypes() {
	return knownTypes.filter((type) => allTypes[type].registry_config !== undefined);
}

/**
 * Get all types that require a namespace.
 * @returns {string[]} Array of type names that require namespace
 */
export function nsRequiredTypes() {
	return knownTypes.filter((type) => allTypes[type].namespace_requirement === 'required');
}

/**
 * Get all types that prohibit a namespace.
 * @returns {string[]} Array of type names that prohibit namespace
 */
export function nsProhibitedTypes() {
	return knownTypes.filter((type) => allTypes[type].namespace_requirement === 'prohibited');
}

/**
 * Get all types that have a default registry.
 * @returns {string[]} Array of type names with default registries
 */
export function defRegistryTypes() {
	return knownTypes.filter((type) => {
		const reg = allTypes[type].default_registry;
		return reg !== null && reg !== undefined;
	});
}

/**
 * Get the raw type data for all known types.
 * @returns {Record<string, PURLTypeInfo>} Map of type names to their info
 */
export function getAllTypeInfo() {
	/** @type {Record<string, PURLTypeInfo>} */
	return fromEntries(knownTypes.map((type) => [type, getTypeInfo(type)]));
}

/**
 * Check if a namespace is valid for a given PURL type.
 * @param {string} type - The PURL type
 * @param {string | null} namespace - The namespace to check
 * @returns {string | null} Error message if invalid, null if valid
 */
export function checkNamespace(type, namespace) {
	const hasNamespace = namespace !== null && namespace !== '';
	const requirement = getNsRequirement(type);

	if (requirement === 'required' && !hasNamespace) {
		return `Type "${type}" requires a namespace`;
	}
	if (requirement === 'prohibited' && hasNamespace) {
		return `Type "${type}" prohibits a namespace`;
	}

	return null;
}

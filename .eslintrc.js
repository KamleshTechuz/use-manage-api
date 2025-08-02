module.exports = {
	'env' : {
		'commonjs' : true,
		'node' : true
	},
	'extends' : 'eslint:recommended',
	'parserOptions' : { 'ecmaVersion': 13 },
	'rules' : {
		'indent' : [
			'error',
			'tab'
		],
		'linebreak-style' : [
			'error',
			'unix'
		],
		'quotes' : [
			'error',
			'single'
		],
		'semi' : [
			'error',
			'always'
		],
		'no-console' : 'error',
		'no-nested-ternary' : 'error',
		'camelcase' : ['error', {
			'ignoreDestructuring' : true,
			'properties' : 'never',
			'ignoreGlobals' : true
		}],
		'prefer-const' : ['error', {
			'destructuring' : 'any',
			'ignoreReadBeforeAssign' : false
		}],
		'object-curly-newline' : ['error', {
			'ObjectExpression' : {
				'multiline' : true, 'minProperties' : 2
			},
			'ObjectPattern' : {
				'multiline' : true, 'minProperties' : 3
			},
			'ImportDeclaration' : 'never',
			'ExportDeclaration' : {
				'multiline' : true, 'minProperties' : 3
			}
		}],
		'no-use-before-define' : 'error',
		'object-curly-spacing' : ['error', 'always'],
		'max-depth' : ['error', 4],
		'newline-per-chained-call' : ['error', { 'ignoreChainWithDepth': 2 }],
		'comma-dangle' : ['error', 'never'],
		'arrow-spacing' : 'error',
		'space-infix-ops' : 'error',
		'space-before-blocks' : ['error', {
			'functions' : 'always', 'keywords' : 'always', 'classes' : 'always'
		}],
		'key-spacing' : [2, {
			'singleLine' : {
				'beforeColon' : false,
				'afterColon' : true
			},
			'multiLine' : {
				'beforeColon' : true,
				'afterColon' : true
			}
		}]
	}
};

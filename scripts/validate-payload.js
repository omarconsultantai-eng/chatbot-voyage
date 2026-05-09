
const fs = require('fs');
const path = require('path');

// Load the example payloads
const examplesPath = path.join(__dirname, '../payload/payload-examples.json');
let examples;
try {
  const rawData = fs.readFileSync(examplesPath);
  examples = JSON.parse(rawData);
} catch (error) {
  console.error('❌ Error loading payload examples:', error.message);
  process.exit(1);
}

// Define the schema and validation rules
const schema = {
  statut: { type: 'string', enum: ['solo', 'couple', 'famille'] },
  destination_choisie: { type: 'string' },
  destinations_suggerees: { type: 'array', itemType: 'string' },
  budget: { type: 'string' }, // budget is a string containing a number
  intervalle_prix: { type: 'string', enum: ['serré', 'confort', 'luxe'] },
  date_conversation: { type: 'string', format: 'date-time' }, // ISO 8601
  session_id: { type: 'string' }
};

// Helper to check if a string is ISO 8601
function isISO8601(str) {
  const regex = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?(Z|[+-]\\d{2}:\\d{2})$/;
  return regex.test(str);
}

// Validate a single payload
function validatePayload(payload, index) {
  console.log(\\n🔍 Validating payload #:);
  const errors = [];
  const successes = [];

  for (const [field, rules] of Object.entries(schema)) {
    if (!(field in payload)) {
      errors.push(❌ : missing);
      continue;
    }

    const value = payload[field];
    let valid = true;
    let message = '';

    // Type check
    switch (rules.type) {
      case 'string':
        if (typeof value !== 'string') {
          valid = false;
          message = xpected string, got ;
        }
        break;
      case 'array':
        if (!Array.isArray(value)) {
          valid = false;
          message = xpected array, got ;
        } else if (rules.itemType && !value.every(item => typeof item === rules.itemType)) {
          valid = false;
          message = xpected array of ;
        }
        break;
    }

    if (!valid) {
      errors.push(❌ : );
      continue;
    }

    // Enum check
    if (rules.enum && !rules.enum.includes(value)) {
      errors.push(❌ : '' is not one of );
      continue;
    }

    // Format check (for date-time)
    if (rules.format === 'date-time' && !isISO8601(value)) {
      errors.push(❌ : '' is not a valid ISO 8601 date-time);
      continue;
    }

    successes.push(✅ : '');
  }

  // Print results
  successes.forEach(s => console.log(  ));
  errors.forEach(e => console.log(  ));

  if (errors.length === 0) {
    console.log(  🎉 Payload # is valid (7/7 fields OK));
    return true;
  } else {
    console.log(  ⚠️ Payload # has  error(s));
    return false;
  }
}

// Main validation
console.log('🚀 Starting payload validation...');
let validCount = 0;
examples.forEach((payload, index) => {
  if (validatePayload(payload, index)) {
    validCount++;
  }
});

console.log(\\n📊 Summary: / payloads are valid);
if (validCount === examples.length) {
  console.log('🎉 All payloads are valid!');
  process.exit(0);
} else {
  console.log('⚠️ Some payloads have errors. Please fix them.');
  process.exit(1);
}


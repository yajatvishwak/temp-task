import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
  const { optionName } = await request.json();

  // BUG: Missing validation for empty optionName. 
  // If optionName is undefined, the following logic might throw or return weird results.
  
  const pros = [
    `High potential for ${optionName} ROI`,
    `Scalability of ${optionName} is proven`
  ];
  const cons = [
    `Initial overhead for ${optionName} is significant`,
    `Maintenance costs of ${optionName} might rise`
  ];

  return json({ pros, cons });
};

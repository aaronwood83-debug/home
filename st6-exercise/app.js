// Sample contract data for demonstration
const sampleContracts = {
    vendor: {
        name: 'Software Vendor License Agreement',
        content: `
SOFTWARE LICENSE AND SERVICES AGREEMENT

This Software License and Services Agreement ("Agreement") is entered into as of January 15, 2025
("Effective Date") by and between:

TechVendor Solutions Inc., a Delaware corporation with offices at 123 Tech Plaza, San Francisco, CA 94105
("Vendor")

AND

Acme Corporation, a Delaware corporation with offices at 456 Business Ave, New York, NY 10001
("Customer")

1. LICENSE GRANT
Vendor grants Customer a non-exclusive, non-transferable license to use the CloudOps Pro software
platform ("Software") for internal business purposes.

2. FEES AND PAYMENT TERMS
Customer shall pay Vendor an annual license fee of $250,000, payable within 30 days of invoice date.
Late payments shall accrue interest at 1.5% per month.

3. TERM AND TERMINATION
This Agreement shall commence on the Effective Date and continue for an initial term of three (3) years,
with automatic renewal for successive one-year periods unless either party provides 90 days written
notice of non-renewal.

4. DATA AND PRIVACY
Vendor shall have access to Customer's data for purposes of providing the Software and may use
aggregated, anonymized data for improving its services and developing new products. Vendor will comply
with applicable data protection laws.

5. LIABILITY AND INDEMNIFICATION
VENDOR'S TOTAL LIABILITY UNDER THIS AGREEMENT SHALL NOT EXCEED THE FEES PAID BY CUSTOMER IN THE
TWELVE (12) MONTHS PRECEDING THE CLAIM. VENDOR SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
CONSEQUENTIAL, OR PUNITIVE DAMAGES.

Customer agrees to indemnify and hold Vendor harmless from any claims arising from Customer's use of
the Software.

6. INTELLECTUAL PROPERTY
All intellectual property rights in the Software and any modifications or enhancements shall remain
the exclusive property of Vendor. Customer acknowledges that no source code will be provided.

7. AUTOMATIC PRICE INCREASES
License fees shall automatically increase by 15% annually upon each renewal, unless otherwise agreed
in writing.

8. DISPUTE RESOLUTION
Any disputes shall be resolved through binding arbitration in San Francisco, California under the
rules of the American Arbitration Association. Each party shall bear its own costs.

9. GOVERNING LAW
This Agreement shall be governed by the laws of the State of California.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the Effective Date.
        `
    },
    employment: {
        name: 'Employment Agreement - Senior Software Developer',
        content: `
EMPLOYMENT AGREEMENT

This Employment Agreement ("Agreement") is made as of February 1, 2025, between:

Digital Innovations LLC, a California limited liability company ("Company")

AND

Jane Smith, residing at 789 Developer Street, Austin, TX 78701 ("Employee")

1. POSITION AND DUTIES
Employee is hired as Senior Software Developer, reporting to the CTO. Employee agrees to devote full
professional time and attention to the Company's business.

2. COMPENSATION
Base salary of $145,000 per year, paid bi-weekly. Employee is eligible for annual performance bonuses
at Company's sole discretion.

3. BENEFITS
Employee is eligible for health insurance, 15 days PTO annually (accruing monthly), and participation
in the Company's 401(k) plan after 12 months of employment.

4. CONFIDENTIALITY AND IP ASSIGNMENT
Employee agrees that all work product, inventions, and intellectual property created during employment
or within 12 months after termination, whether created during work hours or using Company resources,
shall be the exclusive property of the Company.

Employee agrees to maintain confidentiality of all Company information indefinitely.

5. NON-COMPETE AND NON-SOLICITATION
Employee agrees not to engage in any competitive business activities or work for any competitor for a
period of 24 months following termination of employment within a 100-mile radius of any Company office.

Employee shall not solicit Company employees or customers for 24 months after termination.

6. TERMINATION
Employment is at-will and may be terminated by either party at any time. Company may terminate for
Cause (as defined below) immediately without notice or severance.

"Cause" includes: performance issues, violation of policies, misconduct, or failure to meet objectives.

7. WORK SCHEDULE
Employee is expected to be available for work-related communications and tasks outside normal business
hours as needed. Overtime is not compensated as this is a salaried exempt position.

8. MODIFICATION OF TERMS
Company reserves the right to modify compensation, benefits, and terms of employment at any time with
30 days notice.

9. DISPUTE RESOLUTION
Employee waives the right to participate in class action lawsuits against the Company. All disputes
must be resolved through individual arbitration.

10. GOVERNING LAW
This Agreement is governed by California law.

Employee acknowledges reading and understanding this Agreement.

_________________________
Employee Signature & Date
        `
    },
    nda: {
        name: 'Mutual Non-Disclosure Agreement',
        content: `
MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement ("Agreement") is entered into as of March 1, 2025, between:

InnovateCo Technologies Inc., a Delaware corporation ("Party A")

AND

Strategic Partners Group LLC, a New York limited liability company ("Party B")

WHEREAS, the parties wish to explore a potential business relationship and will need to exchange
confidential information.

1. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" means any information disclosed by either party, whether orally, in writing,
or in any other form, including but not limited to: business plans, financial information, customer
lists, technical data, trade secrets, know-how, and any information marked as confidential.

2. OBLIGATIONS
Each party agrees to:
- Maintain confidentiality of all Confidential Information
- Use Confidential Information only for evaluating the potential business relationship
- Limit disclosure to employees and advisors with a need to know
- Protect Confidential Information with the same degree of care used for own confidential information

3. EXCLUSIONS
Obligations do not apply to information that:
- Is publicly available or becomes public through no breach
- Was known prior to disclosure
- Is independently developed
- Is rightfully received from a third party

4. TERM
This Agreement shall remain in effect for five (5) years from the Effective Date. Confidentiality
obligations shall survive termination for an additional five (5) years.

5. RETURN OF MATERIALS
Upon request or termination of discussions, each party shall promptly return or destroy all
Confidential Information and provide written certification of compliance.

6. NO LICENSE
No license or rights are granted under any patents, copyrights, or trade secrets by disclosure of
Confidential Information.

7. REMEDIES
The parties acknowledge that monetary damages may be insufficient for breach, and that injunctive
relief may be appropriate. The prevailing party in any dispute shall be entitled to recover
reasonable attorney's fees and costs.

8. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Delaware, without regard to conflicts
of law principles.

9. ENTIRE AGREEMENT
This Agreement constitutes the entire agreement between the parties regarding confidentiality and
supersedes all prior agreements.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

Party A: InnovateCo Technologies Inc.
Party B: Strategic Partners Group LLC
        `
    }
};

// Contract analysis engine
function analyzeContract(contractText, contractName) {
    // Simulate AI analysis with realistic results based on contract type
    const analysis = {};

    if (contractName.includes('Vendor') || contractName.includes('Software')) {
        analysis.type = 'Software License Agreement';
        analysis.parties = 'TechVendor Solutions Inc. and Acme Corporation';
        analysis.effectiveDate = 'January 15, 2025';
        analysis.value = '$250,000/year';
        analysis.term = '3 years (auto-renewing)';
        analysis.riskLevel = 'High';
        analysis.risks = [
            {
                level: 'high',
                title: 'Automatic 15% Annual Price Increase',
                description: 'Clause 7 mandates automatic 15% fee increases each year, significantly above market rates (typically 3-5%). This could result in costs of $415,000+ by year 5.'
            },
            {
                level: 'high',
                title: 'Broad Data Usage Rights',
                description: 'Vendor retains extensive rights to use customer data for product development. This may violate privacy policies or data governance requirements.'
            },
            {
                level: 'medium',
                title: 'One-Sided Indemnification',
                description: 'Customer indemnifies Vendor but reciprocal protection is not provided. This creates unbalanced risk exposure.'
            },
            {
                level: 'medium',
                title: 'Limited Liability Cap',
                description: 'Vendor liability is capped at 12 months of fees ($250K), which may be insufficient for critical system failures or data breaches.'
            },
            {
                level: 'low',
                title: 'Automatic Renewal Terms',
                description: '90-day termination notice requirement with auto-renewal could lock in unfavorable terms if not carefully tracked.'
            }
        ];
        analysis.keyTerms = [
            'License fee: $250,000/year with 15% automatic annual increases',
            'Payment terms: Net 30 with 1.5% monthly interest on late payments',
            '3-year initial term with automatic annual renewals',
            'Non-exclusive, non-transferable license for internal use only',
            'Vendor retains all IP rights; no source code access',
            'Liability capped at 12 months of fees paid',
            'Binding arbitration in San Francisco, CA',
            'Vendor may use customer data for product improvement'
        ];
        analysis.recommendation = 'REQUIRES NEGOTIATION';
        analysis.recommendationText = 'This contract contains several high-risk provisions that should be renegotiated before signing. The 15% automatic price increase and broad data usage rights are particularly concerning.';
        analysis.nextSteps = `
            <strong>Recommended Actions:</strong>
            <ul style="margin-top: 10px; margin-left: 20px;">
                <li>Negotiate price increase cap (maximum 5% annually tied to CPI)</li>
                <li>Clarify and limit data usage rights; require explicit consent</li>
                <li>Add mutual indemnification provisions</li>
                <li>Increase liability cap to at least $500K for critical failures</li>
                <li>Add performance SLAs with credits for non-compliance</li>
                <li>Require 30-day cancellation notice instead of 90 days</li>
            </ul>
            <p style="margin-top: 10px;"><strong>Estimated review time saved:</strong> 2.8 hours vs. manual review</p>
        `;
    } else if (contractName.includes('Employment')) {
        analysis.type = 'Employment Agreement';
        analysis.parties = 'Digital Innovations LLC and Jane Smith';
        analysis.effectiveDate = 'February 1, 2025';
        analysis.value = '$145,000/year base salary';
        analysis.term = 'At-will employment';
        analysis.riskLevel = 'High';
        analysis.risks = [
            {
                level: 'high',
                title: 'Overly Broad Non-Compete Clause',
                description: '24-month, 100-mile non-compete restriction is likely unenforceable in many jurisdictions and creates significant legal risk. California generally prohibits non-competes entirely.'
            },
            {
                level: 'high',
                title: 'Excessive IP Assignment',
                description: 'Clause assigns ALL IP created within 12 months post-employment, including work done on personal time. This exceeds reasonable business protection and may not be enforceable.'
            },
            {
                level: 'medium',
                title: 'Vague "Cause" Termination Definition',
                description: 'Broad definition of "Cause" (including "performance issues") gives employer excessive discretion to terminate without severance.'
            },
            {
                level: 'medium',
                title: 'Uncompensated Overtime Expectations',
                description: 'Agreement requires availability outside business hours without additional compensation, which could lead to employee burnout and disputes.'
            },
            {
                level: 'medium',
                title: 'Unilateral Modification Rights',
                description: 'Company can modify compensation and benefits with only 30 days notice, providing insufficient employment stability.'
            }
        ];
        analysis.keyTerms = [
            'Base salary: $145,000/year (bi-weekly payments)',
            'Performance bonuses at company discretion',
            '15 days PTO per year (accruing monthly)',
            '401(k) eligibility after 12 months',
            'At-will employment (either party can terminate)',
            '24-month non-compete within 100-mile radius',
            'All work product and 12-month post-employment IP assigned to company',
            'Mandatory individual arbitration; class action waiver'
        ];
        analysis.recommendation = 'DO NOT SIGN - HIGH LEGAL RISK';
        analysis.recommendationText = 'This employment agreement contains multiple provisions that are likely unenforceable and create significant legal exposure. The non-compete clause alone could result in costly litigation.';
        analysis.nextSteps = `
            <strong>Required Revisions Before Approval:</strong>
            <ul style="margin-top: 10px; margin-left: 20px;">
                <li><strong>CRITICAL:</strong> Remove or significantly narrow non-compete (max 6 months, specific competitors only)</li>
                <li>Limit IP assignment to work created during employment using company resources</li>
                <li>Define "Cause" termination more specifically with examples</li>
                <li>Add severance provisions (minimum 2 weeks per year of service)</li>
                <li>Limit compensation modification rights or require mutual agreement</li>
                <li>Clarify overtime expectations and compensation for exempt status</li>
                <li>Consider removing class action waiver (growing legal scrutiny)</li>
            </ul>
            <p style="margin-top: 10px;"><strong>Legal Review Required:</strong> Employment counsel should review given enforceability concerns</p>
        `;
    } else {
        // NDA
        analysis.type = 'Mutual Non-Disclosure Agreement';
        analysis.parties = 'InnovateCo Technologies Inc. and Strategic Partners Group LLC';
        analysis.effectiveDate = 'March 1, 2025';
        analysis.value = 'N/A (protective agreement)';
        analysis.term = '5 years (+ 5 year survival)';
        analysis.riskLevel = 'Low';
        analysis.risks = [
            {
                level: 'medium',
                title: 'Extended Confidentiality Period',
                description: 'Combined 10-year confidentiality period (5 year term + 5 year survival) is longer than typical 3-5 year standards for NDAs.'
            },
            {
                level: 'low',
                title: 'Broad Definition of Confidential Information',
                description: 'Definition includes information not marked as confidential if disclosed orally, which could create ambiguity about what is protected.'
            },
            {
                level: 'low',
                title: 'Delaware Governing Law',
                description: 'Delaware law may not be the most convenient jurisdiction for dispute resolution depending on party locations.'
            }
        ];
        analysis.keyTerms = [
            'Mutual confidentiality obligations for both parties',
            'Purpose: Evaluating potential business relationship',
            '5-year term with additional 5-year survival period',
            'Standard exclusions: public information, prior knowledge, independent development',
            'Return or destruction of materials upon request',
            'No license or IP rights granted',
            'Injunctive relief available for breaches',
            'Prevailing party recovers attorney fees'
        ];
        analysis.recommendation = 'APPROVED WITH MINOR SUGGESTIONS';
        analysis.recommendationText = 'This is a standard mutual NDA with balanced terms. The structure is fair to both parties with typical exclusions and remedies. Minor modifications could improve clarity and reduce the confidentiality period.';
        analysis.nextSteps = `
            <strong>Optional Improvements:</strong>
            <ul style="margin-top: 10px; margin-left: 20px;">
                <li>Consider reducing total confidentiality period to 7 years (3 year term + 4 year survival)</li>
                <li>Clarify that oral disclosures must be confirmed in writing within 30 days to be protected</li>
                <li>Add materiality qualifier for injunctive relief standard</li>
                <li>Consider mutual choice of venue (not just Delaware)</li>
            </ul>
            <p style="margin-top: 10px;"><strong>Approval Status:</strong> Can proceed with signature if minor modifications are declined</p>
            <p style="margin-top: 5px;"><strong>Estimated review time saved:</strong> 3.0 hours vs. manual review</p>
        `;
    }

    return analysis;
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileInput');

    // Click to upload
    uploadArea.addEventListener('click', () => fileInput.click());

    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        const file = e.dataTransfer.files[0];
        if (file) {
            handleFileUpload(file);
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleFileUpload(file);
        }
    });
});

function handleFileUpload(file) {
    // Show loading state
    document.getElementById('loading').style.display = 'block';
    document.getElementById('results').classList.remove('active');
    document.getElementById('noResults').style.display = 'none';

    // Simulate AI processing time
    setTimeout(() => {
        // For demo purposes, analyze as vendor contract
        const analysis = analyzeContract('uploaded file', 'Vendor Software License');
        displayResults(analysis);
        document.getElementById('loading').style.display = 'none';
    }, 2500);
}

function analyzeSampleContract(type) {
    const contract = sampleContracts[type];

    // Show loading state
    document.getElementById('loading').style.display = 'block';
    document.getElementById('results').classList.remove('active');
    document.getElementById('noResults').style.display = 'none';

    // Simulate AI processing time
    setTimeout(() => {
        const analysis = analyzeContract(contract.content, contract.name);
        displayResults(analysis);
        document.getElementById('loading').style.display = 'none';
    }, 2000);
}

function displayResults(analysis) {
    // Show results panel
    document.getElementById('results').classList.add('active');
    document.getElementById('noResults').style.display = 'none';

    // Populate contract info
    document.getElementById('contractType').textContent = analysis.type;
    document.getElementById('parties').textContent = analysis.parties;
    document.getElementById('effectiveDate').textContent = analysis.effectiveDate;
    document.getElementById('contractValue').textContent = analysis.value;
    document.getElementById('termLength').textContent = analysis.term;

    // Risk level badge
    const riskLevelSpan = document.getElementById('riskLevel');
    riskLevelSpan.className = `risk-badge risk-${analysis.riskLevel.toLowerCase()}`;
    riskLevelSpan.textContent = analysis.riskLevel;

    // Risk details
    const riskDetailsDiv = document.getElementById('riskDetails');
    riskDetailsDiv.innerHTML = '';
    analysis.risks.forEach(risk => {
        const riskItem = document.createElement('div');
        riskItem.style.marginBottom = '15px';
        riskItem.innerHTML = `
            <div>
                <span class="risk-badge risk-${risk.level}">${risk.level.toUpperCase()}</span>
                <strong>${risk.title}</strong>
            </div>
            <p style="margin-top: 5px; color: #4a5568;">${risk.description}</p>
        `;
        riskDetailsDiv.appendChild(riskItem);
    });

    // Key terms
    const keyTermsList = document.getElementById('keyTermsList');
    keyTermsList.innerHTML = '';
    analysis.keyTerms.forEach(term => {
        const li = document.createElement('li');
        li.textContent = term;
        keyTermsList.appendChild(li);
    });

    // Recommendation
    document.getElementById('recommendationTitle').textContent =
        analysis.recommendation === 'APPROVED WITH MINOR SUGGESTIONS' ? '✅ ' + analysis.recommendation :
        analysis.recommendation === 'REQUIRES NEGOTIATION' ? '⚠️ ' + analysis.recommendation :
        '❌ ' + analysis.recommendation;
    document.getElementById('recommendationText').textContent = analysis.recommendationText;
    document.getElementById('nextSteps').innerHTML = analysis.nextSteps;

    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

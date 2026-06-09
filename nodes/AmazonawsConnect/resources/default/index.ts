import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Approved Origin",
					"value": "Associate Approved Origin",
					"action": "Associate Approved Origin",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates an approved origin to an Amazon Connect instance.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/approved-origin"
						}
					}
				},
				{
					"name": "Associate Bot",
					"value": "Associate Bot",
					"action": "Associate Bot",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex or Amazon Lex V2 bot.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/bot"
						}
					}
				},
				{
					"name": "Disassociate Bot",
					"value": "Disassociate Bot",
					"action": "Disassociate Bot",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex or Amazon Lex V2 bot. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/bot"
						}
					}
				},
				{
					"name": "Associate Default Vocabulary",
					"value": "Associate Default Vocabulary",
					"action": "Associate Default Vocabulary",
					"description": "Associates an existing vocabulary as the default. Contact Lens for Amazon Connect uses the vocabulary in post-call and real-time analysis sessions for the given language.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/default-vocabulary/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"LanguageCode\"]}}"
						}
					}
				},
				{
					"name": "Associate Instance Storage Config",
					"value": "Associate Instance Storage Config",
					"action": "Associate Instance Storage Config",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a storage resource type for the first time. You can only associate one type of storage configuration in a single call. This means, for example, that you can't define an instance with multiple S3 buckets for storing chat transcripts.</p> <p>This API does not create a resource that doesn't exist. It only associates it to the instance. Ensure that the resource being specified in the storage configuration, like an S3 bucket, exists when being used for association.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/storage-config"
						}
					}
				},
				{
					"name": "Associate Lambda Function",
					"value": "Associate Lambda Function",
					"action": "Associate Lambda Function",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Lambda function.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/lambda-function"
						}
					}
				},
				{
					"name": "Associate Lex Bot",
					"value": "Associate Lex Bot",
					"action": "Associate Lex Bot",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex V1 bot. This API only supports the association of Amazon Lex V1 bots.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/lex-bot"
						}
					}
				},
				{
					"name": "Associate Phone Number Contact Flow",
					"value": "Associate Phone Number Contact Flow",
					"action": "Associate Phone Number Contact Flow",
					"description": "<p>Associates a flow with a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/phone-number/{{$parameter[\"PhoneNumberId\"]}}/contact-flow"
						}
					}
				},
				{
					"name": "Associate Queue Quick Connects",
					"value": "Associate Queue Quick Connects",
					"action": "Associate Queue Quick Connects",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a set of quick connects with a queue.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/associate-quick-connects"
						}
					}
				},
				{
					"name": "Associate Routing Profile Queues",
					"value": "Associate Routing Profile Queues",
					"action": "Associate Routing Profile Queues",
					"description": "Associates a set of queues with a routing profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}/associate-queues"
						}
					}
				},
				{
					"name": "Associate Security Key",
					"value": "Associate Security Key",
					"action": "Associate Security Key",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a security key to the instance.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/security-key"
						}
					}
				},
				{
					"name": "Claim Phone Number",
					"value": "Claim Phone Number",
					"action": "Claim Phone Number",
					"description": "<p>Claims an available phone number to your Amazon Connect instance or traffic distribution group. You can call this API only in the same Amazon Web Services Region where the Amazon Connect instance or traffic distribution group was created.</p> <p>For more information about how to use this operation, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-number.html\">Claim a phone number in your country</a> and <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-numbers-traffic-distribution-groups.html\">Claim phone numbers to traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p> <important> <p>You can call the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_SearchAvailablePhoneNumbers.html\">SearchAvailablePhoneNumbers</a> API for available phone numbers that you can claim. Call the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html\">DescribePhoneNumber</a> API to verify the status of a previous <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html\">ClaimPhoneNumber</a> operation.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/phone-number/claim"
						}
					}
				},
				{
					"name": "Create Agent Status",
					"value": "Create Agent Status",
					"action": "Create Agent Status",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates an agent status for the specified Amazon Connect instance.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/agent-status/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Agent Statuses",
					"value": "List Agent Statuses",
					"action": "List Agent Statuses",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists agent statuses.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/agent-status/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Contact Flow",
					"value": "Create Contact Flow",
					"action": "Create Contact Flow",
					"description": "<p>Creates a flow for the specified Amazon Connect instance.</p> <p>You can also create and update flows using the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html\">Amazon Connect Flow language</a>.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contact-flows/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Contact Flow Module",
					"value": "Create Contact Flow Module",
					"action": "Create Contact Flow Module",
					"description": "Creates a flow module for the specified Amazon Connect instance. ",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contact-flow-modules/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Hours Of Operation",
					"value": "Create Hours Of Operation",
					"action": "Create Hours Of Operation",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates hours of operation. </p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/hours-of-operations/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Instance",
					"value": "Create Instance",
					"action": "Create Instance",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Initiates an Amazon Connect instance with all the supported channels enabled. It does not attach any storage, such as Amazon Simple Storage Service (Amazon S3) or Amazon Kinesis. It also does not allow for any configurations on features, such as Contact Lens for Amazon Connect. </p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance"
						}
					}
				},
				{
					"name": "List Instances",
					"value": "List Instances",
					"action": "List Instances",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Return a list of instances which are in active state, creation-in-progress state, and failed state. Instances that aren't successfully created (they are in a failed state) are returned only for 24 hours after the CreateInstance API was invoked.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance"
						}
					}
				},
				{
					"name": "Create Integration Association",
					"value": "Create Integration Association",
					"action": "Create Integration Association",
					"description": "Creates an Amazon Web Services resource association with an Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/integration-associations"
						}
					}
				},
				{
					"name": "List Integration Associations",
					"value": "List Integration Associations",
					"action": "List Integration Associations",
					"description": "Provides summary information about the Amazon Web Services resource associations for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/integration-associations"
						}
					}
				},
				{
					"name": "Create Participant",
					"value": "Create Participant",
					"action": "Create Participant",
					"description": "Adds a new participant into an on-going chat contact. For more information, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/chat-customize-flow.html\">Customize chat flow experiences by integrating custom participants</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/create-participant"
						}
					}
				},
				{
					"name": "Create Queue",
					"value": "Create Queue",
					"action": "Create Queue",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a new queue for the specified Amazon Connect instance.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig\">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Quick Connect",
					"value": "Create Quick Connect",
					"action": "Create Quick Connect",
					"description": "Creates a quick connect for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/quick-connects/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Quick Connects",
					"value": "List Quick Connects",
					"action": "List Quick Connects",
					"description": "Provides information about the quick connects for the specified Amazon Connect instance. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/quick-connects/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Routing Profile",
					"value": "Create Routing Profile",
					"action": "Create Routing Profile",
					"description": "Creates a new routing profile.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Rule",
					"value": "Create Rule",
					"action": "Create Rule",
					"description": "<p>Creates a rule for the specified Amazon Connect instance.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/connect-rules-language.html\">Rules Function language</a> to code conditions for the rule. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/rules/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Rules",
					"value": "List Rules",
					"action": "List Rules",
					"description": "List all rules for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rules/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Security Profile",
					"value": "Create Security Profile",
					"action": "Create Security Profile",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a security profile.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/security-profiles/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Task Template",
					"value": "Create Task Template",
					"action": "Create Task Template",
					"description": "Creates a new task template in the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/task/template"
						}
					}
				},
				{
					"name": "List Task Templates",
					"value": "List Task Templates",
					"action": "List Task Templates",
					"description": "Lists task templates for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/task/template"
						}
					}
				},
				{
					"name": "Create Traffic Distribution Group",
					"value": "Create Traffic Distribution Group",
					"action": "Create Traffic Distribution Group",
					"description": "<p>Creates a traffic distribution group given an Amazon Connect instance that has been replicated. </p> <p>For more information about creating traffic distribution groups, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/setup-traffic-distribution-groups.html\">Set up traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/traffic-distribution-group"
						}
					}
				},
				{
					"name": "Create Use Case",
					"value": "Create Use Case",
					"action": "Create Use Case",
					"description": "Creates a use case for an integration association.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/integration-associations/{{$parameter[\"IntegrationAssociationId\"]}}/use-cases"
						}
					}
				},
				{
					"name": "List Use Cases",
					"value": "List Use Cases",
					"action": "List Use Cases",
					"description": "Lists the use cases for the integration association. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/integration-associations/{{$parameter[\"IntegrationAssociationId\"]}}/use-cases"
						}
					}
				},
				{
					"name": "Create User",
					"value": "Create User",
					"action": "Create User",
					"description": "<p>Creates a user account for the specified Amazon Connect instance.</p> <p>For information about how to create user accounts using the Amazon Connect console, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/user-management.html\">Add Users</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create User Hierarchy Group",
					"value": "Create User Hierarchy Group",
					"action": "Create User Hierarchy Group",
					"description": "Creates a new user hierarchy group.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/user-hierarchy-groups/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Create Vocabulary",
					"value": "Create Vocabulary",
					"action": "Create Vocabulary",
					"description": "Creates a custom vocabulary associated with your Amazon Connect instance. You can set a custom vocabulary to be your default vocabulary for a given language. Contact Lens for Amazon Connect uses the default vocabulary in post-call and real-time contact analysis sessions for that language.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vocabulary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Delete Contact Flow",
					"value": "Delete Contact Flow",
					"action": "Delete Contact Flow",
					"description": "Deletes a flow for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contact-flows/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowId\"]}}"
						}
					}
				},
				{
					"name": "Describe Contact Flow",
					"value": "Describe Contact Flow",
					"action": "Describe Contact Flow",
					"description": "<p>Describes the specified flow.</p> <p>You can also create and update flows using the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html\">Amazon Connect Flow language</a>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contact-flows/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowId\"]}}"
						}
					}
				},
				{
					"name": "Delete Contact Flow Module",
					"value": "Delete Contact Flow Module",
					"action": "Delete Contact Flow Module",
					"description": "Deletes the specified flow module.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/contact-flow-modules/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowModuleId\"]}}"
						}
					}
				},
				{
					"name": "Describe Contact Flow Module",
					"value": "Describe Contact Flow Module",
					"action": "Describe Contact Flow Module",
					"description": "Describes the specified flow module.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contact-flow-modules/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowModuleId\"]}}"
						}
					}
				},
				{
					"name": "Delete Hours Of Operation",
					"value": "Delete Hours Of Operation",
					"action": "Delete Hours Of Operation",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes an hours of operation.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/hours-of-operations/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"HoursOfOperationId\"]}}"
						}
					}
				},
				{
					"name": "Describe Hours Of Operation",
					"value": "Describe Hours Of Operation",
					"action": "Describe Hours Of Operation",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the hours of operation.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/hours-of-operations/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"HoursOfOperationId\"]}}"
						}
					}
				},
				{
					"name": "Update Hours Of Operation",
					"value": "Update Hours Of Operation",
					"action": "Update Hours Of Operation",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/hours-of-operations/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"HoursOfOperationId\"]}}"
						}
					}
				},
				{
					"name": "Delete Instance",
					"value": "Delete Instance",
					"action": "Delete Instance",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the Amazon Connect instance.</p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Describe Instance",
					"value": "Describe Instance",
					"action": "Describe Instance",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns the current state of the specified instance identifier. It tracks the instance while it is being created and returns an error status, if applicable. </p> <p>If an instance is not created successfully, the instance status reason field returns details relevant to the reason. The instance in a failed state is returned only for 24 hours after the CreateInstance API was invoked.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Delete Integration Association",
					"value": "Delete Integration Association",
					"action": "Delete Integration Association",
					"description": "Deletes an Amazon Web Services resource association from an Amazon Connect instance. The association must not have any use cases associated with it.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/integration-associations/{{$parameter[\"IntegrationAssociationId\"]}}"
						}
					}
				},
				{
					"name": "Delete Quick Connect",
					"value": "Delete Quick Connect",
					"action": "Delete Quick Connect",
					"description": "Deletes a quick connect.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/quick-connects/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QuickConnectId\"]}}"
						}
					}
				},
				{
					"name": "Describe Quick Connect",
					"value": "Describe Quick Connect",
					"action": "Describe Quick Connect",
					"description": "Describes the quick connect.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/quick-connects/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QuickConnectId\"]}}"
						}
					}
				},
				{
					"name": "Delete Rule",
					"value": "Delete Rule",
					"action": "Delete Rule",
					"description": "Deletes a rule for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/rules/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RuleId\"]}}"
						}
					}
				},
				{
					"name": "Describe Rule",
					"value": "Describe Rule",
					"action": "Describe Rule",
					"description": "Describes a rule for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/rules/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RuleId\"]}}"
						}
					}
				},
				{
					"name": "Update Rule",
					"value": "Update Rule",
					"action": "Update Rule",
					"description": "<p>Updates a rule for the specified Amazon Connect instance.</p> <p>Use the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/connect-rules-language.html\">Rules Function language</a> to code conditions for the rule. </p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/rules/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RuleId\"]}}"
						}
					}
				},
				{
					"name": "Delete Security Profile",
					"value": "Delete Security Profile",
					"action": "Delete Security Profile",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes a security profile.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/security-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"SecurityProfileId\"]}}"
						}
					}
				},
				{
					"name": "Describe Security Profile",
					"value": "Describe Security Profile",
					"action": "Describe Security Profile",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Gets basic information about the security profle.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/security-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"SecurityProfileId\"]}}"
						}
					}
				},
				{
					"name": "Update Security Profile",
					"value": "Update Security Profile",
					"action": "Update Security Profile",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates a security profile.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"SecurityProfileId\"]}}"
						}
					}
				},
				{
					"name": "Delete Task Template",
					"value": "Delete Task Template",
					"action": "Delete Task Template",
					"description": "Deletes the task template.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/task/template/{{$parameter[\"TaskTemplateId\"]}}"
						}
					}
				},
				{
					"name": "Get Task Template",
					"value": "Get Task Template",
					"action": "Get Task Template",
					"description": "Gets details about a specific task template in the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/task/template/{{$parameter[\"TaskTemplateId\"]}}"
						}
					}
				},
				{
					"name": "Update Task Template",
					"value": "Update Task Template",
					"action": "Update Task Template",
					"description": "Updates details about a specific task template in the specified Amazon Connect instance. This operation does not support partial updates. Instead it does a full update of template content.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/task/template/{{$parameter[\"TaskTemplateId\"]}}"
						}
					}
				},
				{
					"name": "Delete Traffic Distribution Group",
					"value": "Delete Traffic Distribution Group",
					"action": "Delete Traffic Distribution Group",
					"description": "<p>Deletes a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created.</p> <p>For more information about deleting traffic distribution groups, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/delete-traffic-distribution-groups.html\">Delete traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/traffic-distribution-group/{{$parameter[\"TrafficDistributionGroupId\"]}}"
						}
					}
				},
				{
					"name": "Describe Traffic Distribution Group",
					"value": "Describe Traffic Distribution Group",
					"action": "Describe Traffic Distribution Group",
					"description": "Gets details and status of a traffic distribution group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/traffic-distribution-group/{{$parameter[\"TrafficDistributionGroupId\"]}}"
						}
					}
				},
				{
					"name": "Delete Use Case",
					"value": "Delete Use Case",
					"action": "Delete Use Case",
					"description": "Deletes a use case from an integration association.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/integration-associations/{{$parameter[\"IntegrationAssociationId\"]}}/use-cases/{{$parameter[\"UseCaseId\"]}}"
						}
					}
				},
				{
					"name": "Delete User",
					"value": "Delete User",
					"action": "Delete User",
					"description": "<p>Deletes a user account from the specified Amazon Connect instance.</p> <p>For information about what happens to a user's data when their account is deleted, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/delete-users.html\">Delete Users from Your Amazon Connect Instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}"
						}
					}
				},
				{
					"name": "Describe User",
					"value": "Describe User",
					"action": "Describe User",
					"description": "Describes the specified user account. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID in the Amazon Connect console</a> (it’s the final part of the ARN). The console does not display the user IDs. Instead, list the users and note the IDs provided in the output.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}"
						}
					}
				},
				{
					"name": "Delete User Hierarchy Group",
					"value": "Delete User Hierarchy Group",
					"action": "Delete User Hierarchy Group",
					"description": "Deletes an existing user hierarchy group. It must not be associated with any agents or have any active child groups.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/user-hierarchy-groups/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"HierarchyGroupId\"]}}"
						}
					}
				},
				{
					"name": "Describe User Hierarchy Group",
					"value": "Describe User Hierarchy Group",
					"action": "Describe User Hierarchy Group",
					"description": "Describes the specified hierarchy group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-hierarchy-groups/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"HierarchyGroupId\"]}}"
						}
					}
				},
				{
					"name": "Delete Vocabulary",
					"value": "Delete Vocabulary",
					"action": "Delete Vocabulary",
					"description": "Deletes the vocabulary that has the given identifier.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vocabulary-remove/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"VocabularyId\"]}}"
						}
					}
				},
				{
					"name": "Describe Agent Status",
					"value": "Describe Agent Status",
					"action": "Describe Agent Status",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes an agent status.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/agent-status/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"AgentStatusId\"]}}"
						}
					}
				},
				{
					"name": "Update Agent Status",
					"value": "Update Agent Status",
					"action": "Update Agent Status",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates agent status.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/agent-status/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"AgentStatusId\"]}}"
						}
					}
				},
				{
					"name": "Describe Contact",
					"value": "Describe Contact",
					"action": "Describe Contact",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified contact. </p> <important> <p>Contact information remains available in Amazon Connect for 24 months, and then it is deleted.</p> <p>Only data from November 12, 2021, and later is returned by this API.</p> </important>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contacts/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactId\"]}}"
						}
					}
				},
				{
					"name": "Update Contact",
					"value": "Update Contact",
					"action": "Update Contact",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Adds or updates user-defined contact information associated with the specified contact. At least one field to be updated must be present in the request.</p> <important> <p>You can add or update user-defined contact information for both ongoing and completed contacts.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contacts/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactId\"]}}"
						}
					}
				},
				{
					"name": "Describe Instance Attribute",
					"value": "Describe Instance Attribute",
					"action": "Describe Instance Attribute",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified instance attribute.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/attribute/{{$parameter[\"AttributeType\"]}}"
						}
					}
				},
				{
					"name": "Update Instance Attribute",
					"value": "Update Instance Attribute",
					"action": "Update Instance Attribute",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the value for the specified attribute type.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/attribute/{{$parameter[\"AttributeType\"]}}"
						}
					}
				},
				{
					"name": "Describe Instance Storage Config",
					"value": "Describe Instance Storage Config",
					"action": "Describe Instance Storage Config",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Retrieves the current storage configurations for the specified resource type, association ID, and instance ID.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/storage-config/{{$parameter[\"AssociationId\"]}}#resourceType"
						}
					}
				},
				{
					"name": "Disassociate Instance Storage Config",
					"value": "Disassociate Instance Storage Config",
					"action": "Disassociate Instance Storage Config",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Removes the storage type configurations for the specified resource type and association ID.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/storage-config/{{$parameter[\"AssociationId\"]}}#resourceType"
						}
					}
				},
				{
					"name": "Update Instance Storage Config",
					"value": "Update Instance Storage Config",
					"action": "Update Instance Storage Config",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates an existing configuration for a resource type. This API is idempotent.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/storage-config/{{$parameter[\"AssociationId\"]}}#resourceType"
						}
					}
				},
				{
					"name": "Describe Phone Number",
					"value": "Describe Phone Number",
					"action": "Describe Phone Number",
					"description": "<p>Gets details and status of a phone number that’s claimed to your Amazon Connect instance or traffic distribution group.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling in the Amazon Web Services Region where the traffic distribution group was created, you can use either a phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/phone-number/{{$parameter[\"PhoneNumberId\"]}}"
						}
					}
				},
				{
					"name": "Release Phone Number",
					"value": "Release Phone Number",
					"action": "Release Phone Number",
					"description": "<p>Releases a phone number previously claimed to an Amazon Connect instance or traffic distribution group. You can call this API only in the Amazon Web Services Region where the number was claimed.</p> <important> <p>To release phone numbers from a traffic distribution group, use the <code>ReleasePhoneNumber</code> API, not the Amazon Connect console.</p> <p>After releasing a phone number, the phone number enters into a cooldown period of 30 days. It cannot be searched for or claimed again until the period has ended. If you accidentally release a phone number, contact Amazon Web Services Support.</p> </important>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/phone-number/{{$parameter[\"PhoneNumberId\"]}}"
						}
					}
				},
				{
					"name": "Update Phone Number",
					"value": "Update Phone Number",
					"action": "Update Phone Number",
					"description": "<p>Updates your claimed phone number from its current Amazon Connect instance or traffic distribution group to another Amazon Connect instance or traffic distribution group in the same Amazon Web Services Region.</p> <important> <p>You can call <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html\">DescribePhoneNumber</a> API to verify the status of a previous <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html\">UpdatePhoneNumber</a> operation.</p> </important>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/phone-number/{{$parameter[\"PhoneNumberId\"]}}"
						}
					}
				},
				{
					"name": "Describe Queue",
					"value": "Describe Queue",
					"action": "Describe Queue",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified queue.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}"
						}
					}
				},
				{
					"name": "Describe Routing Profile",
					"value": "Describe Routing Profile",
					"action": "Describe Routing Profile",
					"description": "Describes the specified routing profile.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}"
						}
					}
				},
				{
					"name": "Describe User Hierarchy Structure",
					"value": "Describe User Hierarchy Structure",
					"action": "Describe User Hierarchy Structure",
					"description": "Describes the hierarchy structure of the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-hierarchy-structure/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Update User Hierarchy Structure",
					"value": "Update User Hierarchy Structure",
					"action": "Update User Hierarchy Structure",
					"description": "Updates the user hierarchy structure: add, remove, and rename user hierarchy levels.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/user-hierarchy-structure/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Describe Vocabulary",
					"value": "Describe Vocabulary",
					"action": "Describe Vocabulary",
					"description": "Describes the specified vocabulary.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vocabulary/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"VocabularyId\"]}}"
						}
					}
				},
				{
					"name": "Disassociate Approved Origin",
					"value": "Disassociate Approved Origin",
					"action": "Disassociate Approved Origin",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes access to integrated applications from Amazon Connect.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/approved-origin#origin"
						}
					}
				},
				{
					"name": "Disassociate Lambda Function",
					"value": "Disassociate Lambda Function",
					"action": "Disassociate Lambda Function",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Remove the Lambda function from the dropdown options available in the relevant flow blocks.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/lambda-function#functionArn"
						}
					}
				},
				{
					"name": "Disassociate Lex Bot",
					"value": "Disassociate Lex Bot",
					"action": "Disassociate Lex Bot",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex bot.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/lex-bot#botName&lexRegion"
						}
					}
				},
				{
					"name": "Disassociate Phone Number Contact Flow",
					"value": "Disassociate Phone Number Contact Flow",
					"action": "Disassociate Phone Number Contact Flow",
					"description": "<p>Removes the flow association from a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/phone-number/{{$parameter[\"PhoneNumberId\"]}}/contact-flow#instanceId"
						}
					}
				},
				{
					"name": "Disassociate Queue Quick Connects",
					"value": "Disassociate Queue Quick Connects",
					"action": "Disassociate Queue Quick Connects",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Disassociates a set of quick connects from a queue.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/disassociate-quick-connects"
						}
					}
				},
				{
					"name": "Disassociate Routing Profile Queues",
					"value": "Disassociate Routing Profile Queues",
					"action": "Disassociate Routing Profile Queues",
					"description": "Disassociates a set of queues from a routing profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}/disassociate-queues"
						}
					}
				},
				{
					"name": "Disassociate Security Key",
					"value": "Disassociate Security Key",
					"action": "Disassociate Security Key",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the specified security key.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/security-key/{{$parameter[\"AssociationId\"]}}"
						}
					}
				},
				{
					"name": "Dismiss User Contact",
					"value": "Dismiss User Contact",
					"action": "Dismiss User Contact",
					"description": "Dismisses contacts from an agent’s CCP and returns the agent to an available state, which allows the agent to receive a new routed contact. Contacts can only be dismissed if they are in a <code>MISSED</code>, <code>ERROR</code>, <code>ENDED</code>, or <code>REJECTED</code> state in the <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html\">Agent Event Stream</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}/contact"
						}
					}
				},
				{
					"name": "Get Contact Attributes",
					"value": "Get Contact Attributes",
					"action": "Get Contact Attributes",
					"description": "Retrieves the contact attributes for the specified contact.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contact/attributes/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"InitialContactId\"]}}"
						}
					}
				},
				{
					"name": "Get Current Metric Data",
					"value": "Get Current Metric Data",
					"action": "Get Current Metric Data",
					"description": "<p>Gets the real-time metric data from the specified Amazon Connect instance.</p> <p>For a description of each metric, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html\">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/metrics/current/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Get Current User Data",
					"value": "Get Current User Data",
					"action": "Get Current User Data",
					"description": "Gets the real-time active user data from the specified Amazon Connect instance. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/metrics/userdata/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Get Federation Token",
					"value": "Get Federation Token",
					"action": "Get Federation Token",
					"description": "<p>Retrieves a token for federation.</p> <note> <p>This API doesn't support root users. If you try to invoke GetFederationToken with root credentials, an error message similar to the following one appears: </p> <p> <code>Provided identity: Principal: .... User: .... cannot be used for federation with Amazon Connect</code> </p> </note>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user/federate/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Get Metric Data",
					"value": "Get Metric Data",
					"action": "Get Metric Data",
					"description": "<p>Gets historical metric data from the specified Amazon Connect instance.</p> <p>For a description of each historical metric, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html\">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/metrics/historical/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Get Metric Data V 2",
					"value": "Get Metric Data V 2",
					"action": "Get Metric Data V 2",
					"description": "<p>Gets metric data from the specified Amazon Connect instance. </p> <p> <code>GetMetricDataV2</code> offers more features than <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_GetMetricData.html\">GetMetricData</a>, the previous version of this API. It has new metrics, offers filtering at a metric level, and offers the ability to filter and group data by channels, queues, routing profiles, agents, and agent hierarchy levels. It can retrieve historical data for the last 14 days, in 24-hour intervals.</p> <p>For a description of the historical metrics that are supported by <code>GetMetricDataV2</code> and <code>GetMetricData</code>, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html\">Historical metrics definitions</a> in the <i>Amazon Connect Administrator's Guide</i>. </p> <p>This API is not available in the Amazon Web Services GovCloud (US) Regions.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/metrics/data"
						}
					}
				},
				{
					"name": "Get Traffic Distribution",
					"value": "Get Traffic Distribution",
					"action": "Get Traffic Distribution",
					"description": "Retrieves the current traffic distribution for a given traffic distribution group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/traffic-distribution/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "Update Traffic Distribution",
					"value": "Update Traffic Distribution",
					"action": "Update Traffic Distribution",
					"description": "<p>Updates the traffic distribution for a given traffic distribution group. </p> <p>For more information about updating a traffic distribution group, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/update-telephony-traffic-distribution.html\">Update telephony traffic distribution across Amazon Web Services Regions </a> in the <i>Amazon Connect Administrator Guide</i>. </p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/traffic-distribution/{{$parameter[\"Id\"]}}"
						}
					}
				},
				{
					"name": "List Approved Origins",
					"value": "List Approved Origins",
					"action": "List Approved Origins",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all approved origins associated with the instance.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/approved-origins"
						}
					}
				},
				{
					"name": "List Bots",
					"value": "List Bots",
					"action": "List Bots",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>For the specified version of Amazon Lex, returns a paginated list of all the Amazon Lex bots currently associated with the instance. Use this API to returns both Amazon Lex V1 and V2 bots.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/bots#lexVersion"
						}
					}
				},
				{
					"name": "List Contact Flow Modules",
					"value": "List Contact Flow Modules",
					"action": "List Contact Flow Modules",
					"description": "Provides information about the flow modules for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contact-flow-modules-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Contact Flows",
					"value": "List Contact Flows",
					"action": "List Contact Flows",
					"description": "<p>Provides information about the flows for the specified Amazon Connect instance.</p> <p>You can also create and update flows using the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html\">Amazon Connect Flow language</a>.</p> <p>For more information about flows, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/concepts-contact-flows.html\">Flows</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contact-flows-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Contact References",
					"value": "List Contact References",
					"action": "List Contact References",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>For the specified <code>referenceTypes</code>, returns a list of references associated with the contact. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/contact/references/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactId\"]}}#referenceTypes"
						}
					}
				},
				{
					"name": "List Default Vocabularies",
					"value": "List Default Vocabularies",
					"action": "List Default Vocabularies",
					"description": "Lists the default vocabularies for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/default-vocabulary-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Hours Of Operations",
					"value": "List Hours Of Operations",
					"action": "List Hours Of Operations",
					"description": "<p>Provides information about the hours of operation for the specified Amazon Connect instance.</p> <p>For more information about hours of operation, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/set-hours-operation.html\">Set the Hours of Operation for a Queue</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/hours-of-operations-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Instance Attributes",
					"value": "List Instance Attributes",
					"action": "List Instance Attributes",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all attribute types for the given instance.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/attributes"
						}
					}
				},
				{
					"name": "List Instance Storage Configs",
					"value": "List Instance Storage Configs",
					"action": "List Instance Storage Configs",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of storage configs for the identified instance and resource type.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/storage-configs#resourceType"
						}
					}
				},
				{
					"name": "List Lambda Functions",
					"value": "List Lambda Functions",
					"action": "List Lambda Functions",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all Lambda functions that display in the dropdown options in the relevant flow blocks.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/lambda-functions"
						}
					}
				},
				{
					"name": "List Lex Bots",
					"value": "List Lex Bots",
					"action": "List Lex Bots",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all the Amazon Lex V1 bots currently associated with the instance. To return both Amazon Lex V1 and V2 bots, use the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_ListBots.html\">ListBots</a> API. </p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/lex-bots"
						}
					}
				},
				{
					"name": "List Phone Numbers",
					"value": "List Phone Numbers",
					"action": "List Phone Numbers",
					"description": "<p>Provides information about the phone numbers for the specified Amazon Connect instance. </p> <p>For more information about phone numbers, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html\">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <important> <p>The phone number <code>Arn</code> value that is returned from each of the items in the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_ListPhoneNumbers.html#connect-ListPhoneNumbers-response-PhoneNumberSummaryList\">PhoneNumberSummaryList</a> cannot be used to tag phone number resources. It will fail with a <code>ResourceNotFoundException</code>. Instead, use the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_ListPhoneNumbersV2.html\">ListPhoneNumbersV2</a> API. It returns the new phone number ARN that can be used to tag phone number resources.</p> </important>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/phone-numbers-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Phone Numbers V 2",
					"value": "List Phone Numbers V 2",
					"action": "List Phone Numbers V 2",
					"description": "<p>Lists phone numbers claimed to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with traffic distribution group.</p> <p>For more information about phone numbers, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html\">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/phone-number/list"
						}
					}
				},
				{
					"name": "List Prompts",
					"value": "List Prompts",
					"action": "List Prompts",
					"description": "Provides information about the prompts for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prompts-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Queue Quick Connects",
					"value": "List Queue Quick Connects",
					"action": "List Queue Quick Connects",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the quick connects associated with a queue.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/quick-connects"
						}
					}
				},
				{
					"name": "List Queues",
					"value": "List Queues",
					"action": "List Queues",
					"description": "<p>Provides information about the queues for the specified Amazon Connect instance.</p> <p>If you do not specify a <code>QueueTypes</code> parameter, both standard and agent queues are returned. This might cause an unexpected truncation of results if you have more than 1000 agents and you limit the number of results of the API call in code.</p> <p>For more information about queues, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/concepts-queues-standard-and-agent.html\">Queues: Standard and Agent</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/queues-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Routing Profile Queues",
					"value": "List Routing Profile Queues",
					"action": "List Routing Profile Queues",
					"description": "Lists the queues associated with a routing profile.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}/queues"
						}
					}
				},
				{
					"name": "Update Routing Profile Queues",
					"value": "Update Routing Profile Queues",
					"action": "Update Routing Profile Queues",
					"description": "Updates the properties associated with a set of queues for a routing profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}/queues"
						}
					}
				},
				{
					"name": "List Routing Profiles",
					"value": "List Routing Profiles",
					"action": "List Routing Profiles",
					"description": "<p>Provides summary information about the routing profiles for the specified Amazon Connect instance.</p> <p>For more information about routing profiles, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing.html\">Routing Profiles</a> and <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/routing-profiles.html\">Create a Routing Profile</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/routing-profiles-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Security Keys",
					"value": "List Security Keys",
					"action": "List Security Keys",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all security keys associated with the instance.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/security-keys"
						}
					}
				},
				{
					"name": "List Security Profile Permissions",
					"value": "List Security Profile Permissions",
					"action": "List Security Profile Permissions",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the permissions granted to a security profile.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/security-profiles-permissions/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"SecurityProfileId\"]}}"
						}
					}
				},
				{
					"name": "List Security Profiles",
					"value": "List Security Profiles",
					"action": "List Security Profiles",
					"description": "<p>Provides summary information about the security profiles for the specified Amazon Connect instance.</p> <p>For more information about security profiles, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/connect-security-profiles.html\">Security Profiles</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/security-profiles-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "<p>Lists the tags for the specified resource.</p> <p>For sample policies that use tags, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/security_iam_id-based-policy-examples.html\">Amazon Connect Identity-Based Policy Examples</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "<p>Adds the specified tags to the specified resource.</p> <p>Some of the supported resource types are agents, routing profiles, queues, quick connects, contact flows, agent statuses, hours of operation, phone numbers, security profiles, and task templates. For a complete list, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/tagging.html\">Tagging resources in Amazon Connect</a>.</p> <p>For sample policies that use tags, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/security_iam_id-based-policy-examples.html\">Amazon Connect Identity-Based Policy Examples</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}"
						}
					}
				},
				{
					"name": "List Traffic Distribution Groups",
					"value": "List Traffic Distribution Groups",
					"action": "List Traffic Distribution Groups",
					"description": "Lists traffic distribution groups.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/traffic-distribution-groups"
						}
					}
				},
				{
					"name": "List User Hierarchy Groups",
					"value": "List User Hierarchy Groups",
					"action": "List User Hierarchy Groups",
					"description": "<p>Provides summary information about the hierarchy groups for the specified Amazon Connect instance.</p> <p>For more information about agent hierarchies, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/agent-hierarchy.html\">Set Up Agent Hierarchies</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-hierarchy-groups-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "List Users",
					"value": "List Users",
					"action": "List Users",
					"description": "Provides summary information about the users for the specified Amazon Connect instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Monitor Contact",
					"value": "Monitor Contact",
					"action": "Monitor Contact",
					"description": "Initiates silent monitoring of a contact. The Contact Control Panel (CCP) of the user specified by <i>userId</i> will be set to silent monitoring mode on the contact.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/monitor"
						}
					}
				},
				{
					"name": "Put User Status",
					"value": "Put User Status",
					"action": "Put User Status",
					"description": "<p>Changes the current status of a user or agent in Amazon Connect. If the agent is currently handling a contact, this sets the agent's next status.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/metrics-agent-status.html\">Agent status</a> and <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/set-next-status.html\">Set your next status</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}/status"
						}
					}
				},
				{
					"name": "Replicate Instance",
					"value": "Replicate Instance",
					"action": "Replicate Instance",
					"description": "<p>Replicates an Amazon Connect instance in the specified Amazon Web Services Region.</p> <p>For more information about replicating an Amazon Connect instance, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/create-replica-connect-instance.html\">Create a replica of your existing Amazon Connect instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/instance/{{$parameter[\"InstanceId\"]}}/replicate"
						}
					}
				},
				{
					"name": "Resume Contact Recording",
					"value": "Resume Contact Recording",
					"action": "Resume Contact Recording",
					"description": "<p>When a contact is being recorded, and the recording has been suspended using SuspendContactRecording, this API resumes recording the call.</p> <p>Only voice recordings are supported at this time.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/resume-recording"
						}
					}
				},
				{
					"name": "Search Available Phone Numbers",
					"value": "Search Available Phone Numbers",
					"action": "Search Available Phone Numbers",
					"description": "Searches for available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with the traffic distribution group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/phone-number/search-available"
						}
					}
				},
				{
					"name": "Search Queues",
					"value": "Search Queues",
					"action": "Search Queues",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches queues in an Amazon Connect instance, with optional filtering.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/search-queues"
						}
					}
				},
				{
					"name": "Search Routing Profiles",
					"value": "Search Routing Profiles",
					"action": "Search Routing Profiles",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches routing profiles in an Amazon Connect instance, with optional filtering.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/search-routing-profiles"
						}
					}
				},
				{
					"name": "Search Security Profiles",
					"value": "Search Security Profiles",
					"action": "Search Security Profiles",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches security profiles in an Amazon Connect instance, with optional filtering.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/search-security-profiles"
						}
					}
				},
				{
					"name": "Search Users",
					"value": "Search Users",
					"action": "Search Users",
					"description": "<p>Searches users in an Amazon Connect instance, with optional filtering.</p> <note> <p> <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/search-users"
						}
					}
				},
				{
					"name": "Search Vocabularies",
					"value": "Search Vocabularies",
					"action": "Search Vocabularies",
					"description": "Searches for vocabularies within a specific Amazon Connect instance using <code>State</code>, <code>NameStartsWith</code>, and <code>LanguageCode</code>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vocabulary-summary/{{$parameter[\"InstanceId\"]}}"
						}
					}
				},
				{
					"name": "Start Chat Contact",
					"value": "Start Chat Contact",
					"action": "Start Chat Contact",
					"description": "<p>Initiates a flow to start a new chat for the customer. Response of this API provides a token required to obtain credentials from the <a href=\"https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html\">CreateParticipantConnection</a> API in the Amazon Connect Participant Service.</p> <p>When a new chat contact is successfully created, clients must subscribe to the participant’s connection for the created chat within 5 minutes. This is achieved by invoking <a href=\"https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html\">CreateParticipantConnection</a> with WEBSOCKET and CONNECTION_CREDENTIALS. </p> <p>A 429 error occurs in the following situations:</p> <ul> <li> <p>API rate limit is exceeded. API TPS throttling returns a <code>TooManyRequests</code> exception.</p> </li> <li> <p>The <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html\">quota for concurrent active chats</a> is exceeded. Active chat throttling returns a <code>LimitExceededException</code>.</p> </li> </ul> <p>If you use the <code>ChatDurationInMinutes</code> parameter and receive a 400 error, your account may not support the ability to configure custom chat durations. For more information, contact Amazon Web Services Support. </p> <p>For more information about chat, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/chat.html\">Chat</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contact/chat"
						}
					}
				},
				{
					"name": "Start Contact Recording",
					"value": "Start Contact Recording",
					"action": "Start Contact Recording",
					"description": "<p>Starts recording the contact: </p> <ul> <li> <p>If the API is called <i>before</i> the agent joins the call, recording starts when the agent joins the call.</p> </li> <li> <p>If the API is called <i>after</i> the agent joins the call, recording starts at the time of the API call.</p> </li> </ul> <p>StartContactRecording is a one-time action. For example, if you use StopContactRecording to stop recording an ongoing call, you can't use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend and resume it, such as when collecting sensitive information (for example, a credit card number), use SuspendContactRecording and ResumeContactRecording.</p> <p>You can use this API to override the recording behavior configured in the <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/set-recording-behavior.html\">Set recording behavior</a> block.</p> <p>Only voice recordings are supported at this time.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/start-recording"
						}
					}
				},
				{
					"name": "Start Contact Streaming",
					"value": "Start Contact Streaming",
					"action": "Start Contact Streaming",
					"description": "<p> Initiates real-time message streaming for a new chat contact.</p> <p> For more information about message streaming, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/chat-message-streaming.html\">Enable real-time chat message streaming</a> in the <i>Amazon Connect Administrator Guide</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/start-streaming"
						}
					}
				},
				{
					"name": "Start Outbound Voice Contact",
					"value": "Start Outbound Voice Contact",
					"action": "Start Outbound Voice Contact",
					"description": "<p>Places an outbound call to a contact, and then initiates the flow. It performs the actions in the flow that's specified (in <code>ContactFlowId</code>).</p> <p>Agents do not initiate the outbound API, which means that they do not dial the contact. If the flow places an outbound call to a contact, and then puts the contact in queue, the call is then routed to the agent, like any other inbound case.</p> <p>There is a 60-second dialing timeout for this operation. If the call is not connected after 60 seconds, it fails.</p> <note> <p>UK numbers with a 447 prefix are not allowed by default. Before you can dial these UK mobile numbers, you must submit a service quota increase request. For more information, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html\">Amazon Connect Service Quotas</a> in the <i>Amazon Connect Administrator Guide</i>. </p> </note> <note> <p>Campaign calls are not allowed by default. Before you can make a call with <code>TrafficType</code> = <code>CAMPAIGN</code>, you must submit a service quota increase request to the quota <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#outbound-communications-quotas\">Amazon Connect campaigns</a>. </p> </note>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contact/outbound-voice"
						}
					}
				},
				{
					"name": "Start Task Contact",
					"value": "Start Task Contact",
					"action": "Start Task Contact",
					"description": "Initiates a flow to start a new task.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contact/task"
						}
					}
				},
				{
					"name": "Stop Contact",
					"value": "Stop Contact",
					"action": "Stop Contact",
					"description": "<p>Ends the specified contact. This call does not work for the following initiation methods:</p> <ul> <li> <p>DISCONNECT</p> </li> <li> <p>TRANSFER</p> </li> <li> <p>QUEUE_TRANSFER</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/stop"
						}
					}
				},
				{
					"name": "Stop Contact Recording",
					"value": "Stop Contact Recording",
					"action": "Stop Contact Recording",
					"description": "<p>Stops recording a call when a contact is being recorded. StopContactRecording is a one-time action. If you use StopContactRecording to stop recording an ongoing call, you can't use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend it for sensitive information (for example, to collect a credit card number), and then restart it, use SuspendContactRecording and ResumeContactRecording.</p> <p>Only voice recordings are supported at this time.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/stop-recording"
						}
					}
				},
				{
					"name": "Stop Contact Streaming",
					"value": "Stop Contact Streaming",
					"action": "Stop Contact Streaming",
					"description": " Ends message streaming on a specified contact. To restart message streaming on that contact, call the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_StartContactStreaming.html\">StartContactStreaming</a> API. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/stop-streaming"
						}
					}
				},
				{
					"name": "Suspend Contact Recording",
					"value": "Suspend Contact Recording",
					"action": "Suspend Contact Recording",
					"description": "<p>When a contact is being recorded, this API suspends recording the call. For example, you might suspend the call recording while collecting sensitive information, such as a credit card number. Then use ResumeContactRecording to restart recording. </p> <p>The period of time that the recording is suspended is filled with silence in the final recording. </p> <p>Only voice recordings are supported at this time.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/suspend-recording"
						}
					}
				},
				{
					"name": "Transfer Contact",
					"value": "Transfer Contact",
					"action": "Transfer Contact",
					"description": "<p>Transfers contacts from one agent or queue to another agent or queue at any point after a contact is created. You can transfer a contact to another queue by providing the flow which orchestrates the contact to the destination queue. This gives you more control over contact handling and helps you adhere to the service level agreement (SLA) guaranteed to your customers.</p> <p>Note the following requirements:</p> <ul> <li> <p>Transfer is supported for only <code>TASK</code> contacts.</p> </li> <li> <p>Do not use both <code>QueueId</code> and <code>UserId</code> in the same call.</p> </li> <li> <p>The following flow types are supported: Inbound flow, Transfer to agent flow, and Transfer to queue flow.</p> </li> <li> <p>The <code>TransferContact</code> API can be called only on active contacts.</p> </li> <li> <p>A contact cannot be transferred more than 11 times.</p> </li> </ul>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/transfer"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes the specified tags from the specified resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"resourceArn\"]}}#tagKeys"
						}
					}
				},
				{
					"name": "Update Contact Attributes",
					"value": "Update Contact Attributes",
					"action": "Update Contact Attributes",
					"description": "<p>Creates or updates user-defined contact attributes associated with the specified contact.</p> <p>You can create or update user-defined attributes for both ongoing and completed contacts. For example, while the call is active, you can update the customer's name or the reason the customer called. You can add notes about steps that the agent took during the call that display to the next agent that takes the call. You can also update attributes for a contact using data from your CRM application and save the data with the contact in Amazon Connect. You could also flag calls for additional analysis, such as legal review or to identify abusive callers.</p> <p>Contact attributes are available in Amazon Connect for 24 months, and are then deleted. For information about contact record retention and the maximum size of the contact record attributes section, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#feature-limits\">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/attributes"
						}
					}
				},
				{
					"name": "Update Contact Flow Content",
					"value": "Update Contact Flow Content",
					"action": "Update Contact Flow Content",
					"description": "<p>Updates the specified flow.</p> <p>You can also create and update flows using the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html\">Amazon Connect Flow language</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact-flows/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowId\"]}}/content"
						}
					}
				},
				{
					"name": "Update Contact Flow Metadata",
					"value": "Update Contact Flow Metadata",
					"action": "Update Contact Flow Metadata",
					"description": "Updates metadata about specified flow.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact-flows/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowId\"]}}/metadata"
						}
					}
				},
				{
					"name": "Update Contact Flow Module Content",
					"value": "Update Contact Flow Module Content",
					"action": "Update Contact Flow Module Content",
					"description": "Updates specified flow module for the specified Amazon Connect instance. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact-flow-modules/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowModuleId\"]}}/content"
						}
					}
				},
				{
					"name": "Update Contact Flow Module Metadata",
					"value": "Update Contact Flow Module Metadata",
					"action": "Update Contact Flow Module Metadata",
					"description": "Updates metadata about specified flow module.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact-flow-modules/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowModuleId\"]}}/metadata"
						}
					}
				},
				{
					"name": "Update Contact Flow Name",
					"value": "Update Contact Flow Name",
					"action": "Update Contact Flow Name",
					"description": "<p>The name of the flow.</p> <p>You can also create and update flows using the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html\">Amazon Connect Flow language</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact-flows/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactFlowId\"]}}/name"
						}
					}
				},
				{
					"name": "Update Contact Schedule",
					"value": "Update Contact Schedule",
					"action": "Update Contact Schedule",
					"description": "Updates the scheduled time of a task contact that is already scheduled.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/contact/schedule"
						}
					}
				},
				{
					"name": "Update Participant Role Config",
					"value": "Update Participant Role Config",
					"action": "Update Participant Role Config",
					"description": "<p>Updates timeouts for when human chat participants are to be considered idle, and when agents are automatically disconnected from a chat due to idleness. You can set four timers:</p> <ul> <li> <p>Customer idle timeout</p> </li> <li> <p>Customer auto-disconnect timeout</p> </li> <li> <p>Agent idle timeout</p> </li> <li> <p>Agent auto-disconnect timeout</p> </li> </ul> <p>For more information about how chat timeouts work, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html\">Set up chat timeouts for human participants</a>. </p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/contact/participant-role-config/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"ContactId\"]}}"
						}
					}
				},
				{
					"name": "Update Queue Hours Of Operation",
					"value": "Update Queue Hours Of Operation",
					"action": "Update Queue Hours Of Operation",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation for the specified queue.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/hours-of-operation"
						}
					}
				},
				{
					"name": "Update Queue Max Contacts",
					"value": "Update Queue Max Contacts",
					"action": "Update Queue Max Contacts",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the maximum number of contacts allowed in a queue before it is considered full.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/max-contacts"
						}
					}
				},
				{
					"name": "Update Queue Name",
					"value": "Update Queue Name",
					"action": "Update Queue Name",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the name and description of a queue. At least <code>Name</code> or <code>Description</code> must be provided.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/name"
						}
					}
				},
				{
					"name": "Update Queue Outbound Caller Config",
					"value": "Update Queue Outbound Caller Config",
					"action": "Update Queue Outbound Caller Config",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the outbound caller ID name, number, and outbound whisper flow for a specified queue.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig\">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/outbound-caller-config"
						}
					}
				},
				{
					"name": "Update Queue Status",
					"value": "Update Queue Status",
					"action": "Update Queue Status",
					"description": "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the status of the queue.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/queues/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QueueId\"]}}/status"
						}
					}
				},
				{
					"name": "Update Quick Connect Config",
					"value": "Update Quick Connect Config",
					"action": "Update Quick Connect Config",
					"description": "Updates the configuration settings for the specified quick connect.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quick-connects/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QuickConnectId\"]}}/config"
						}
					}
				},
				{
					"name": "Update Quick Connect Name",
					"value": "Update Quick Connect Name",
					"action": "Update Quick Connect Name",
					"description": "Updates the name and description of a quick connect. The request accepts the following data in JSON format. At least <code>Name</code> or <code>Description</code> must be provided.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/quick-connects/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"QuickConnectId\"]}}/name"
						}
					}
				},
				{
					"name": "Update Routing Profile Concurrency",
					"value": "Update Routing Profile Concurrency",
					"action": "Update Routing Profile Concurrency",
					"description": "Updates the channels that agents can handle in the Contact Control Panel (CCP) for a routing profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}/concurrency"
						}
					}
				},
				{
					"name": "Update Routing Profile Default Outbound Queue",
					"value": "Update Routing Profile Default Outbound Queue",
					"action": "Update Routing Profile Default Outbound Queue",
					"description": "Updates the default outbound queue of a routing profile.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}/default-outbound-queue"
						}
					}
				},
				{
					"name": "Update Routing Profile Name",
					"value": "Update Routing Profile Name",
					"action": "Update Routing Profile Name",
					"description": "Updates the name and description of a routing profile. The request accepts the following data in JSON format. At least <code>Name</code> or <code>Description</code> must be provided.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/routing-profiles/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"RoutingProfileId\"]}}/name"
						}
					}
				},
				{
					"name": "Update User Hierarchy",
					"value": "Update User Hierarchy",
					"action": "Update User Hierarchy",
					"description": "Assigns the specified hierarchy group to the specified user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}/hierarchy"
						}
					}
				},
				{
					"name": "Update User Hierarchy Group Name",
					"value": "Update User Hierarchy Group Name",
					"action": "Update User Hierarchy Group Name",
					"description": "Updates the name of the user hierarchy group. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/user-hierarchy-groups/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"HierarchyGroupId\"]}}/name"
						}
					}
				},
				{
					"name": "Update User Identity Info",
					"value": "Update User Identity Info",
					"action": "Update User Identity Info",
					"description": "<p>Updates the identity information for the specified user.</p> <important> <p>We strongly recommend limiting who has the ability to invoke <code>UpdateUserIdentityInfo</code>. Someone with that ability can change the login credentials of other users by changing their email address. This poses a security risk to your organization. They can change the email address of a user to the attacker's email address, and then reset the password through email. For more information, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-best-practices.html\">Best Practices for Security Profiles</a> in the <i>Amazon Connect Administrator Guide</i>.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}/identity-info"
						}
					}
				},
				{
					"name": "Update User Phone Config",
					"value": "Update User Phone Config",
					"action": "Update User Phone Config",
					"description": "Updates the phone configuration settings for the specified user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}/phone-config"
						}
					}
				},
				{
					"name": "Update User Routing Profile",
					"value": "Update User Routing Profile",
					"action": "Update User Routing Profile",
					"description": "Assigns the specified routing profile to the specified user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}/routing-profile"
						}
					}
				},
				{
					"name": "Update User Security Profiles",
					"value": "Update User Security Profiles",
					"action": "Update User Security Profiles",
					"description": "Assigns the specified security profiles to the specified user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/{{$parameter[\"InstanceId\"]}}/{{$parameter[\"UserId\"]}}/security-profiles"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /instance/{InstanceId}/approved-origin",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approved Origin"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approved Origin"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Origin",
			"name": "Origin",
			"type": "string",
			"default": "",
			"description": "The domain to add to your allow list.",
			"routing": {
				"send": {
					"property": "Origin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approved Origin"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Approved Origin"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/bot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Bot"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Bot"
					]
				}
			}
		},
		{
			"displayName": "Lex Bot",
			"name": "LexBot",
			"type": "json",
			"default": "{\n  \"LexRegion\": {}\n}",
			"description": "Configuration information of an Amazon Lex bot.",
			"routing": {
				"send": {
					"property": "LexBot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Bot"
					]
				}
			}
		},
		{
			"displayName": "Lex V 2 Bot",
			"name": "LexV2Bot",
			"type": "json",
			"default": "{}",
			"description": "Configuration information of an Amazon Lex V2 bot.",
			"routing": {
				"send": {
					"property": "LexV2Bot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Bot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Bot"
					]
				}
			}
		},
		{
			"displayName": "POST /instance/{InstanceId}/bot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Bot"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Bot"
					]
				}
			}
		},
		{
			"displayName": "Lex Bot",
			"name": "LexBot",
			"type": "json",
			"default": "{\n  \"LexRegion\": {}\n}",
			"description": "Configuration information of an Amazon Lex bot.",
			"routing": {
				"send": {
					"property": "LexBot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Bot"
					]
				}
			}
		},
		{
			"displayName": "Lex V 2 Bot",
			"name": "LexV2Bot",
			"type": "json",
			"default": "{}",
			"description": "Configuration information of an Amazon Lex V2 bot.",
			"routing": {
				"send": {
					"property": "LexV2Bot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Bot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Bot"
					]
				}
			}
		},
		{
			"displayName": "PUT /default-vocabulary/{InstanceId}/{LanguageCode}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Default Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Default Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "LanguageCode",
			"required": true,
			"description": "The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html\">What is Amazon Transcribe?</a> ",
			"default": "ar-AE",
			"type": "options",
			"options": [
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Default Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Vocabulary Id",
			"name": "VocabularyId",
			"type": "string",
			"default": "",
			"description": "The identifier of the custom vocabulary. If this is empty, the default is set to none.",
			"routing": {
				"send": {
					"property": "VocabularyId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Default Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Default Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/storage-config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Instance Storage Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Type",
			"name": "ResourceType",
			"type": "options",
			"default": "CHAT_TRANSCRIPTS",
			"description": "A valid resource type.",
			"options": [
				{
					"name": "CHAT TRANSCRIPTS",
					"value": "CHAT_TRANSCRIPTS"
				},
				{
					"name": "CALL RECORDINGS",
					"value": "CALL_RECORDINGS"
				},
				{
					"name": "SCHEDULED REPORTS",
					"value": "SCHEDULED_REPORTS"
				},
				{
					"name": "MEDIA STREAMS",
					"value": "MEDIA_STREAMS"
				},
				{
					"name": "CONTACT TRACE RECORDS",
					"value": "CONTACT_TRACE_RECORDS"
				},
				{
					"name": "AGENT EVENTS",
					"value": "AGENT_EVENTS"
				},
				{
					"name": "REAL TIME CONTACT ANALYSIS SEGMENTS",
					"value": "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS"
				},
				{
					"name": "ATTACHMENTS",
					"value": "ATTACHMENTS"
				},
				{
					"name": "CONTACT EVALUATIONS",
					"value": "CONTACT_EVALUATIONS"
				}
			],
			"routing": {
				"send": {
					"property": "ResourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Instance Storage Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Storage Config",
			"name": "StorageConfig",
			"type": "json",
			"default": "{\n  \"StorageType\": {},\n  \"S3Config\": {},\n  \"KinesisVideoStreamConfig\": {},\n  \"KinesisStreamConfig\": {},\n  \"KinesisFirehoseConfig\": {}\n}",
			"description": "The storage configuration for the instance.",
			"routing": {
				"send": {
					"property": "StorageConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/lambda-function",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lambda Function"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lambda Function"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function Arn",
			"name": "FunctionArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.",
			"routing": {
				"send": {
					"property": "FunctionArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lambda Function"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lambda Function"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/lex-bot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lex Bot"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Lex Bot",
			"name": "LexBot",
			"type": "json",
			"default": "{\n  \"LexRegion\": {}\n}",
			"description": "Configuration information of an Amazon Lex bot.",
			"routing": {
				"send": {
					"property": "LexBot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "PUT /phone-number/{PhoneNumberId}/contact-flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Id",
			"name": "PhoneNumberId",
			"required": true,
			"description": "A unique identifier for the phone number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"type": "string",
			"default": "",
			"description": "The identifier of the flow.",
			"routing": {
				"send": {
					"property": "ContactFlowId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /queues/{InstanceId}/{QueueId}/associate-quick-connects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Queue Quick Connects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quick Connect Ids",
			"name": "QuickConnectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The quick connects to associate with this queue.",
			"routing": {
				"send": {
					"property": "QuickConnectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "POST /routing-profiles/{InstanceId}/{RoutingProfileId}/associate-queues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Routing Profile Queues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Queue Configs",
			"name": "QueueConfigs",
			"type": "json",
			"default": "[\n  {\n    \"QueueReference\": {\n      \"QueueId\": {},\n      \"Channel\": {}\n    },\n    \"Priority\": {},\n    \"Delay\": {}\n  }\n]",
			"description": "The queues to associate with this routing profile.",
			"routing": {
				"send": {
					"property": "QueueConfigs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/security-key",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Security Key"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Security Key"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key",
			"name": "Key",
			"type": "string",
			"default": "",
			"description": "A valid security key in PEM format.",
			"routing": {
				"send": {
					"property": "Key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Security Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Security Key"
					]
				}
			}
		},
		{
			"displayName": "POST /phone-number/claim",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Phone Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Arn",
			"name": "TargetArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.",
			"routing": {
				"send": {
					"property": "TargetArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Phone Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone Number",
			"name": "PhoneNumber",
			"type": "string",
			"default": "",
			"description": "The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.",
			"routing": {
				"send": {
					"property": "PhoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Description",
			"name": "PhoneNumberDescription",
			"type": "string",
			"default": "",
			"description": "The description of the phone number.",
			"routing": {
				"send": {
					"property": "PhoneNumberDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Phone Number"
					]
				}
			}
		},
		{
			"displayName": "PUT /agent-status/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the status.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the status.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "State",
			"name": "State",
			"type": "options",
			"default": "ENABLED",
			"description": "The state of the status.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "State",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Display Order",
			"name": "DisplayOrder",
			"type": "number",
			"default": 0,
			"description": "The display order of the status.",
			"routing": {
				"send": {
					"property": "DisplayOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Agent Status"
					]
				}
			}
		},
		{
			"displayName": "GET /agent-status/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "Agent Status Types",
			"name": "AgentStatusTypes",
			"description": "Available agent status types.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "AgentStatusTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Agent Statuses"
					]
				}
			}
		},
		{
			"displayName": "PUT /contact-flows/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the flow.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "CONTACT_FLOW",
			"description": "The type of the flow. For descriptions of the available types, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types\">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.",
			"options": [
				{
					"name": "CONTACT FLOW",
					"value": "CONTACT_FLOW"
				},
				{
					"name": "CUSTOMER QUEUE",
					"value": "CUSTOMER_QUEUE"
				},
				{
					"name": "CUSTOMER HOLD",
					"value": "CUSTOMER_HOLD"
				},
				{
					"name": "CUSTOMER WHISPER",
					"value": "CUSTOMER_WHISPER"
				},
				{
					"name": "AGENT HOLD",
					"value": "AGENT_HOLD"
				},
				{
					"name": "AGENT WHISPER",
					"value": "AGENT_WHISPER"
				},
				{
					"name": "OUTBOUND WHISPER",
					"value": "OUTBOUND_WHISPER"
				},
				{
					"name": "AGENT TRANSFER",
					"value": "AGENT_TRANSFER"
				},
				{
					"name": "QUEUE TRANSFER",
					"value": "QUEUE_TRANSFER"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the flow. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "The content of the flow. ",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "PUT /contact-flow-modules/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the flow module.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the flow module. ",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "The content of the flow module.",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "PUT /hours-of-operations/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the hours of operation.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the hours of operation.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Time Zone",
			"name": "TimeZone",
			"type": "string",
			"default": "",
			"description": "The time zone of the hours of operation.",
			"routing": {
				"send": {
					"property": "TimeZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Config",
			"name": "Config",
			"type": "json",
			"default": "[\n  {\n    \"StartTime\": {},\n    \"EndTime\": {}\n  }\n]",
			"description": "Configuration information for the hours of operation: day, start time, and end time.",
			"routing": {
				"send": {
					"property": "Config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Management Type",
			"name": "IdentityManagementType",
			"type": "options",
			"default": "SAML",
			"description": "The type of identity management for your Amazon Connect users.",
			"options": [
				{
					"name": "SAML",
					"value": "SAML"
				},
				{
					"name": "CONNECT MANAGED",
					"value": "CONNECT_MANAGED"
				},
				{
					"name": "EXISTING DIRECTORY",
					"value": "EXISTING_DIRECTORY"
				}
			],
			"routing": {
				"send": {
					"property": "IdentityManagementType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"displayName": "Instance Alias",
			"name": "InstanceAlias",
			"type": "string",
			"default": "",
			"description": "The name for your instance.",
			"routing": {
				"send": {
					"property": "InstanceAlias",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"displayName": "Directory Id",
			"name": "DirectoryId",
			"type": "string",
			"default": "",
			"description": "The identifier for the directory.",
			"routing": {
				"send": {
					"property": "DirectoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Inbound Calls Enabled",
			"name": "InboundCallsEnabled",
			"type": "boolean",
			"default": true,
			"description": "Your contact center handles incoming contacts.",
			"routing": {
				"send": {
					"property": "InboundCallsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outbound Calls Enabled",
			"name": "OutboundCallsEnabled",
			"type": "boolean",
			"default": true,
			"description": "Your contact center allows outbound calls.",
			"routing": {
				"send": {
					"property": "OutboundCallsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /instance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instances"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instances"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instances"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instances"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/integration-associations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Integration Type",
			"name": "IntegrationType",
			"type": "options",
			"default": "EVENT",
			"description": "The type of information to be ingested.",
			"options": [
				{
					"name": "EVENT",
					"value": "EVENT"
				},
				{
					"name": "VOICE ID",
					"value": "VOICE_ID"
				},
				{
					"name": "PINPOINT APP",
					"value": "PINPOINT_APP"
				},
				{
					"name": "WISDOM ASSISTANT",
					"value": "WISDOM_ASSISTANT"
				},
				{
					"name": "WISDOM KNOWLEDGE BASE",
					"value": "WISDOM_KNOWLEDGE_BASE"
				},
				{
					"name": "CASES DOMAIN",
					"value": "CASES_DOMAIN"
				}
			],
			"routing": {
				"send": {
					"property": "IntegrationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Integration Arn",
			"name": "IntegrationArn",
			"type": "string",
			"default": "",
			"description": "<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>",
			"routing": {
				"send": {
					"property": "IntegrationArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Source Application Url",
			"name": "SourceApplicationUrl",
			"type": "string",
			"default": "",
			"description": "The URL for the external application. This field is only required for the EVENT integration type.",
			"routing": {
				"send": {
					"property": "SourceApplicationUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Source Application Name",
			"name": "SourceApplicationName",
			"type": "string",
			"default": "",
			"description": "The name of the external application. This field is only required for the EVENT integration type.",
			"routing": {
				"send": {
					"property": "SourceApplicationName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Source Type",
			"name": "SourceType",
			"type": "options",
			"default": "SALESFORCE",
			"description": "The type of the data source. This field is only required for the EVENT integration type.",
			"options": [
				{
					"name": "SALESFORCE",
					"value": "SALESFORCE"
				},
				{
					"name": "ZENDESK",
					"value": "ZENDESK"
				}
			],
			"routing": {
				"send": {
					"property": "SourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Integration Association"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/integration-associations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "Integration Type",
			"name": "integrationType",
			"description": "The integration type.",
			"default": "EVENT",
			"type": "options",
			"options": [
				{
					"name": "EVENT",
					"value": "EVENT"
				},
				{
					"name": "VOICE ID",
					"value": "VOICE_ID"
				},
				{
					"name": "PINPOINT APP",
					"value": "PINPOINT_APP"
				},
				{
					"name": "WISDOM ASSISTANT",
					"value": "WISDOM_ASSISTANT"
				},
				{
					"name": "WISDOM KNOWLEDGE BASE",
					"value": "WISDOM_KNOWLEDGE_BASE"
				},
				{
					"name": "CASES DOMAIN",
					"value": "CASES_DOMAIN"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "integrationType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Integration Associations"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/create-participant",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Participant Details",
			"name": "ParticipantDetails",
			"type": "json",
			"default": "{\n  \"DisplayName\": {}\n}",
			"description": "The details to add for the participant.",
			"routing": {
				"send": {
					"property": "ParticipantDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Participant"
					]
				}
			}
		},
		{
			"displayName": "PUT /queues/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the queue.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the queue.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Outbound Caller Config",
			"name": "OutboundCallerConfig",
			"type": "json",
			"default": "{\n  \"OutboundCallerIdNumberId\": {},\n  \"OutboundFlowId\": {}\n}",
			"description": "The outbound caller ID name, number, and outbound whisper flow.",
			"routing": {
				"send": {
					"property": "OutboundCallerConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Hours Of Operation Id",
			"name": "HoursOfOperationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the hours of operation.",
			"routing": {
				"send": {
					"property": "HoursOfOperationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Max Contacts",
			"name": "MaxContacts",
			"type": "number",
			"default": 0,
			"description": "The maximum number of contacts that can be in the queue before it is considered full.",
			"routing": {
				"send": {
					"property": "MaxContacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Quick Connect Ids",
			"name": "QuickConnectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The quick connects available to agents who are working the queue.",
			"routing": {
				"send": {
					"property": "QuickConnectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Queue"
					]
				}
			}
		},
		{
			"displayName": "PUT /quick-connects/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Quick Connect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the quick connect.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the quick connect.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Quick Connect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quick Connect Config",
			"name": "QuickConnectConfig",
			"type": "json",
			"default": "{\n  \"UserConfig\": {},\n  \"QueueConfig\": {},\n  \"PhoneConfig\": {}\n}",
			"description": "Contains configuration settings for a quick connect.",
			"routing": {
				"send": {
					"property": "QuickConnectConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "GET /quick-connects/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Quick Connect Types",
			"name": "QuickConnectTypes",
			"description": "The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE).",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "QuickConnectTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "PUT /routing-profiles/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the routing profile. Must not be more than 127 characters.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "Description of the routing profile. Must not be more than 250 characters.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Default Outbound Queue Id",
			"name": "DefaultOutboundQueueId",
			"type": "string",
			"default": "",
			"description": "The default outbound queue for the routing profile.",
			"routing": {
				"send": {
					"property": "DefaultOutboundQueueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Queue Configs",
			"name": "QueueConfigs",
			"type": "json",
			"default": "[\n  {\n    \"QueueReference\": {\n      \"QueueId\": {},\n      \"Channel\": {}\n    },\n    \"Priority\": {},\n    \"Delay\": {}\n  }\n]",
			"description": "<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html\">Amazon Connect service quotas</a>. </p>",
			"routing": {
				"send": {
					"property": "QueueConfigs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Media Concurrencies",
			"name": "MediaConcurrencies",
			"type": "json",
			"default": "[\n  {\n    \"Concurrency\": {},\n    \"CrossChannelBehavior\": {}\n  }\n]",
			"description": "The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.",
			"routing": {
				"send": {
					"property": "MediaConcurrencies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /rules/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "A unique name for the rule.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Trigger Event Source",
			"name": "TriggerEventSource",
			"type": "json",
			"default": "{\n  \"IntegrationAssociationId\": {}\n}",
			"description": "The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ",
			"routing": {
				"send": {
					"property": "TriggerEventSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function",
			"name": "Function",
			"type": "string",
			"default": "",
			"description": "The conditions of the rule.",
			"routing": {
				"send": {
					"property": "Function",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Actions",
			"name": "Actions",
			"type": "json",
			"default": "[\n  {\n    \"TaskAction\": {},\n    \"EventBridgeAction\": {},\n    \"AssignContactCategoryAction\": {},\n    \"SendNotificationAction\": {}\n  }\n]",
			"description": "A list of actions to be run when the rule is triggered.",
			"routing": {
				"send": {
					"property": "Actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Publish Status",
			"name": "PublishStatus",
			"type": "options",
			"default": "DRAFT",
			"description": "The publish status of the rule.",
			"options": [
				{
					"name": "DRAFT",
					"value": "DRAFT"
				},
				{
					"name": "PUBLISHED",
					"value": "PUBLISHED"
				}
			],
			"routing": {
				"send": {
					"property": "PublishStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /rules/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Publish Status",
			"name": "publishStatus",
			"description": "The publish status of the rule.",
			"default": "DRAFT",
			"type": "options",
			"options": [
				{
					"name": "DRAFT",
					"value": "DRAFT"
				},
				{
					"name": "PUBLISHED",
					"value": "PUBLISHED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "publishStatus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Event Source Name",
			"name": "eventSourceName",
			"description": "The name of the event source.",
			"default": "OnPostCallAnalysisAvailable",
			"type": "options",
			"options": [
				{
					"name": "On Post Call Analysis Available",
					"value": "OnPostCallAnalysisAvailable"
				},
				{
					"name": "On Real Time Call Analysis Available",
					"value": "OnRealTimeCallAnalysisAvailable"
				},
				{
					"name": "On Post Chat Analysis Available",
					"value": "OnPostChatAnalysisAvailable"
				},
				{
					"name": "On Zendesk Ticket Create",
					"value": "OnZendeskTicketCreate"
				},
				{
					"name": "On Zendesk Ticket Status Update",
					"value": "OnZendeskTicketStatusUpdate"
				},
				{
					"name": "On Salesforce Case Create",
					"value": "OnSalesforceCaseCreate"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "eventSourceName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Rules"
					]
				}
			}
		},
		{
			"displayName": "PUT /security-profiles/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Security Profile Name",
			"name": "SecurityProfileName",
			"type": "string",
			"default": "",
			"description": "The name of the security profile.",
			"routing": {
				"send": {
					"property": "SecurityProfileName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the security profile.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "Permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Permissions assigned to the security profile. For a list of valid permissions, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html\">List of security profile permissions</a>. ",
			"routing": {
				"send": {
					"property": "Permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Allowed Access Control Tags",
			"name": "AllowedAccessControlTags",
			"type": "json",
			"default": "{}",
			"description": "The list of tags that a security profile uses to restrict access to resources in Amazon Connect.",
			"routing": {
				"send": {
					"property": "AllowedAccessControlTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Tag Restricted Resources",
			"name": "TagRestrictedResources",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ",
			"routing": {
				"send": {
					"property": "TagRestrictedResources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Security Profile"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/task/template",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the task template.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the task template.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"type": "string",
			"default": "",
			"description": "The identifier of the flow that runs by default when a task is created by referencing this template.",
			"routing": {
				"send": {
					"property": "ContactFlowId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "Constraints",
			"type": "json",
			"default": "{\n  \"RequiredFields\": [\n    {\n      \"Id\": {}\n    }\n  ],\n  \"ReadOnlyFields\": {},\n  \"InvisibleFields\": {}\n}",
			"description": "Describes constraints that apply to the template fields.",
			"routing": {
				"send": {
					"property": "Constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Defaults",
			"name": "Defaults",
			"type": "json",
			"default": "{\n  \"DefaultFieldValues\": [\n    {\n      \"Id\": {},\n      \"DefaultValue\": {}\n    }\n  ]\n}",
			"description": "Describes default values for fields on a template.",
			"routing": {
				"send": {
					"property": "Defaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "ACTIVE",
			"description": "Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "INACTIVE",
					"value": "INACTIVE"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fields",
			"name": "Fields",
			"type": "json",
			"default": "[\n  {\n    \"Id\": {\n      \"Name\": {}\n    },\n    \"Description\": {},\n    \"Type\": {},\n    \"SingleSelectOptions\": {}\n  }\n]",
			"description": "Fields that are part of the template.",
			"routing": {
				"send": {
					"property": "Fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Task Template"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/task/template",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "<p>The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.</p> <important> <p>It is not expected that you set this because the value returned in the previous response is always null.</p> </important>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "<p>The maximum number of results to return per page.</p> <important> <p>It is not expected that you set this.</p> </important>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.",
			"default": "ACTIVE",
			"type": "options",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "INACTIVE",
					"value": "INACTIVE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "The name of the task template.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Task Templates"
					]
				}
			}
		},
		{
			"displayName": "PUT /traffic-distribution-group",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Distribution Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name for the traffic distribution group. ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description for the traffic distribution group.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Distribution Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "PUT /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Use Case"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Use Case"
					]
				}
			}
		},
		{
			"displayName": "Integration Association Id",
			"name": "IntegrationAssociationId",
			"required": true,
			"description": "The identifier for the integration association.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Use Case"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Use Case Type",
			"name": "UseCaseType",
			"type": "options",
			"default": "RULES_EVALUATION",
			"description": "The type of use case to associate to the integration association. Each integration association can have only one of each use case type.",
			"options": [
				{
					"name": "RULES EVALUATION",
					"value": "RULES_EVALUATION"
				},
				{
					"name": "CONNECT CAMPAIGNS",
					"value": "CONNECT_CAMPAIGNS"
				}
			],
			"routing": {
				"send": {
					"property": "UseCaseType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Use Case"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Use Case"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Use Case"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "Integration Association Id",
			"name": "IntegrationAssociationId",
			"required": true,
			"description": "The identifier for the integration association.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Use Cases"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "Username",
			"type": "string",
			"default": "",
			"description": "The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.",
			"routing": {
				"send": {
					"property": "Username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Identity Info",
			"name": "IdentityInfo",
			"type": "json",
			"default": "{\n  \"LastName\": {},\n  \"Email\": {},\n  \"SecondaryEmail\": {},\n  \"Mobile\": {}\n}",
			"description": "Contains information about the identity of a user.",
			"routing": {
				"send": {
					"property": "IdentityInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone Config",
			"name": "PhoneConfig",
			"type": "json",
			"default": "{\n  \"AutoAccept\": {},\n  \"AfterContactWorkTimeLimit\": {},\n  \"DeskPhoneNumber\": {}\n}",
			"description": "Contains information about the phone configuration settings for a user.",
			"routing": {
				"send": {
					"property": "PhoneConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Directory User Id",
			"name": "DirectoryUserId",
			"type": "string",
			"default": "",
			"description": "<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>",
			"routing": {
				"send": {
					"property": "DirectoryUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Security Profile Ids",
			"name": "SecurityProfileIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifier of the security profile for the user.",
			"routing": {
				"send": {
					"property": "SecurityProfileIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"type": "string",
			"default": "",
			"description": "The identifier of the routing profile for the user.",
			"routing": {
				"send": {
					"property": "RoutingProfileId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Hierarchy Group Id",
			"name": "HierarchyGroupId",
			"type": "string",
			"default": "",
			"description": "The identifier of the hierarchy group for the user.",
			"routing": {
				"send": {
					"property": "HierarchyGroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "PUT /user-hierarchy-groups/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Hierarchy Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the user hierarchy group. Must not be more than 100 characters.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Parent Group Id",
			"name": "ParentGroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.",
			"routing": {
				"send": {
					"property": "ParentGroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "POST /vocabulary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Vocabulary Name",
			"name": "VocabularyName",
			"type": "string",
			"default": "",
			"description": "A unique name of the custom vocabulary.",
			"routing": {
				"send": {
					"property": "VocabularyName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "ar-AE",
			"description": "The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html\">What is Amazon Transcribe?</a> ",
			"options": [
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table\">Create a custom vocabulary using a table</a>.",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contact-flows/{InstanceId}/{ContactFlowId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"required": true,
			"description": "The identifier of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "GET /contact-flows/{InstanceId}/{ContactFlowId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"required": true,
			"description": "The identifier of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "DELETE /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Module Id",
			"name": "ContactFlowModuleId",
			"required": true,
			"description": "The identifier of the flow module.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "GET /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Module Id",
			"name": "ContactFlowModuleId",
			"required": true,
			"description": "The identifier of the flow module.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact Flow Module"
					]
				}
			}
		},
		{
			"displayName": "DELETE /hours-of-operations/{InstanceId}/{HoursOfOperationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hours Of Operation Id",
			"name": "HoursOfOperationId",
			"required": true,
			"description": "The identifier for the hours of operation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "GET /hours-of-operations/{InstanceId}/{HoursOfOperationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hours Of Operation Id",
			"name": "HoursOfOperationId",
			"required": true,
			"description": "The identifier for the hours of operation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "POST /hours-of-operations/{InstanceId}/{HoursOfOperationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hours Of Operation Id",
			"name": "HoursOfOperationId",
			"required": true,
			"description": "The identifier of the hours of operation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the hours of operation.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the hours of operation.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Time Zone",
			"name": "TimeZone",
			"type": "string",
			"default": "",
			"description": "The time zone of the hours of operation.",
			"routing": {
				"send": {
					"property": "TimeZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Config",
			"name": "Config",
			"type": "json",
			"default": "[\n  {\n    \"StartTime\": {},\n    \"EndTime\": {}\n  }\n]",
			"description": "Configuration information of the hours of operation.",
			"routing": {
				"send": {
					"property": "Config",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Instance"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Integration Association Id",
			"name": "IntegrationAssociationId",
			"required": true,
			"description": "The identifier for the integration association.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Association"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Integration Association"
					]
				}
			}
		},
		{
			"displayName": "DELETE /quick-connects/{InstanceId}/{QuickConnectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Quick Connect Id",
			"name": "QuickConnectId",
			"required": true,
			"description": "The identifier for the quick connect.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "GET /quick-connects/{InstanceId}/{QuickConnectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Quick Connect Id",
			"name": "QuickConnectId",
			"required": true,
			"description": "The identifier for the quick connect.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Quick Connect"
					]
				}
			}
		},
		{
			"displayName": "DELETE /rules/{InstanceId}/{RuleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Id",
			"name": "RuleId",
			"required": true,
			"description": "A unique identifier for the rule.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Rule"
					]
				}
			}
		},
		{
			"displayName": "GET /rules/{InstanceId}/{RuleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Id",
			"name": "RuleId",
			"required": true,
			"description": "A unique identifier for the rule.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Rule"
					]
				}
			}
		},
		{
			"displayName": "PUT /rules/{InstanceId}/{RuleId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "Rule Id",
			"name": "RuleId",
			"required": true,
			"description": "A unique identifier for the rule.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Function",
			"name": "Function",
			"type": "string",
			"default": "",
			"description": "The conditions of the rule.",
			"routing": {
				"send": {
					"property": "Function",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Actions",
			"name": "Actions",
			"type": "json",
			"default": "[\n  {\n    \"TaskAction\": {},\n    \"EventBridgeAction\": {},\n    \"AssignContactCategoryAction\": {},\n    \"SendNotificationAction\": {}\n  }\n]",
			"description": "A list of actions to be run when the rule is triggered.",
			"routing": {
				"send": {
					"property": "Actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Publish Status",
			"name": "PublishStatus",
			"type": "options",
			"default": "DRAFT",
			"description": "The publish status of the rule.",
			"options": [
				{
					"name": "DRAFT",
					"value": "DRAFT"
				},
				{
					"name": "PUBLISHED",
					"value": "PUBLISHED"
				}
			],
			"routing": {
				"send": {
					"property": "PublishStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Rule"
					]
				}
			}
		},
		{
			"displayName": "DELETE /security-profiles/{InstanceId}/{SecurityProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Security Profile Id",
			"name": "SecurityProfileId",
			"required": true,
			"description": "The identifier for the security profle.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Security Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /security-profiles/{InstanceId}/{SecurityProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Security Profile Id",
			"name": "SecurityProfileId",
			"required": true,
			"description": "The identifier for the security profle.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Security Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /security-profiles/{InstanceId}/{SecurityProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Security Profile Id",
			"name": "SecurityProfileId",
			"required": true,
			"description": "The identifier for the security profle.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the security profile.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "Permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The permissions granted to a security profile. For a list of valid permissions, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html\">List of security profile permissions</a>.",
			"routing": {
				"send": {
					"property": "Permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Allowed Access Control Tags",
			"name": "AllowedAccessControlTags",
			"type": "json",
			"default": "{}",
			"description": "The list of tags that a security profile uses to restrict access to resources in Amazon Connect.",
			"routing": {
				"send": {
					"property": "AllowedAccessControlTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Tag Restricted Resources",
			"name": "TagRestrictedResources",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of resources that a security profile applies tag restrictions to in Amazon Connect.",
			"routing": {
				"send": {
					"property": "TagRestrictedResources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Security Profile"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/task/template/{TaskTemplateId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Task Template"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Task Template"
					]
				}
			}
		},
		{
			"displayName": "Task Template Id",
			"name": "TaskTemplateId",
			"required": true,
			"description": "A unique identifier for the task template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Task Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Task Template"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/task/template/{TaskTemplateId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Task Template"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Task Template"
					]
				}
			}
		},
		{
			"displayName": "Task Template Id",
			"name": "TaskTemplateId",
			"required": true,
			"description": "A unique identifier for the task template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Task Template"
					]
				}
			}
		},
		{
			"displayName": "Snapshot Version",
			"name": "snapshotVersion",
			"description": "The system generated version of a task template that is associated with a task, when the task is created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "snapshotVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Task Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Task Template"
					]
				}
			}
		},
		{
			"displayName": "POST /instance/{InstanceId}/task/template/{TaskTemplateId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Task Template Id",
			"name": "TaskTemplateId",
			"required": true,
			"description": "A unique identifier for the task template.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the task template.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the task template.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"type": "string",
			"default": "",
			"description": "The identifier of the flow that runs by default when a task is created by referencing this template.",
			"routing": {
				"send": {
					"property": "ContactFlowId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Constraints",
			"name": "Constraints",
			"type": "json",
			"default": "{\n  \"RequiredFields\": [\n    {\n      \"Id\": {}\n    }\n  ],\n  \"ReadOnlyFields\": {},\n  \"InvisibleFields\": {}\n}",
			"description": "Describes constraints that apply to the template fields.",
			"routing": {
				"send": {
					"property": "Constraints",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Defaults",
			"name": "Defaults",
			"type": "json",
			"default": "{\n  \"DefaultFieldValues\": [\n    {\n      \"Id\": {},\n      \"DefaultValue\": {}\n    }\n  ]\n}",
			"description": "Describes default values for fields on a template.",
			"routing": {
				"send": {
					"property": "Defaults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "ACTIVE",
			"description": "Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "INACTIVE",
					"value": "INACTIVE"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "Fields",
			"type": "json",
			"default": "[\n  {\n    \"Id\": {\n      \"Name\": {}\n    },\n    \"Description\": {},\n    \"Type\": {},\n    \"SingleSelectOptions\": {}\n  }\n]",
			"description": "Fields that are part of the template.",
			"routing": {
				"send": {
					"property": "Fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Task Template"
					]
				}
			}
		},
		{
			"displayName": "DELETE /traffic-distribution-group/{TrafficDistributionGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Traffic Distribution Group Id",
			"name": "TrafficDistributionGroupId",
			"required": true,
			"description": "The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "GET /traffic-distribution-group/{TrafficDistributionGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Traffic Distribution Group Id",
			"name": "TrafficDistributionGroupId",
			"required": true,
			"description": "The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Traffic Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases/{UseCaseId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Use Case"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Use Case"
					]
				}
			}
		},
		{
			"displayName": "Integration Association Id",
			"name": "IntegrationAssociationId",
			"required": true,
			"description": "The identifier for the integration association.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Use Case"
					]
				}
			}
		},
		{
			"displayName": "Use Case Id",
			"name": "UseCaseId",
			"required": true,
			"description": "The identifier for the use case.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Use Case"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Use Case"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{InstanceId}/{UserId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{InstanceId}/{UserId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "DELETE /user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Hierarchy Group Id",
			"name": "HierarchyGroupId",
			"required": true,
			"description": "The identifier of the hierarchy group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "GET /user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Hierarchy Group Id",
			"name": "HierarchyGroupId",
			"required": true,
			"description": "The identifier of the hierarchy group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Hierarchy Group"
					]
				}
			}
		},
		{
			"displayName": "POST /vocabulary-remove/{InstanceId}/{VocabularyId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Vocabulary Id",
			"name": "VocabularyId",
			"required": true,
			"description": "The identifier of the custom vocabulary.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "GET /agent-status/{InstanceId}/{AgentStatusId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Agent Status Id",
			"name": "AgentStatusId",
			"required": true,
			"description": "The identifier for the agent status.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Agent Status"
					]
				}
			}
		},
		{
			"displayName": "POST /agent-status/{InstanceId}/{AgentStatusId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Agent Status Id",
			"name": "AgentStatusId",
			"required": true,
			"description": "The identifier of the agent status.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the agent status.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the agent status.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "State",
			"type": "options",
			"default": "ENABLED",
			"description": "The state of the agent status.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "State",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Display Order",
			"name": "DisplayOrder",
			"type": "number",
			"default": 0,
			"description": "The display order of the agent status.",
			"routing": {
				"send": {
					"property": "DisplayOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Reset Order Number",
			"name": "ResetOrderNumber",
			"type": "boolean",
			"default": true,
			"description": "A number indicating the reset order of the agent status.",
			"routing": {
				"send": {
					"property": "ResetOrderNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Agent Status"
					]
				}
			}
		},
		{
			"displayName": "GET /contacts/{InstanceId}/{ContactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact"
					]
				}
			}
		},
		{
			"displayName": "Contact Id",
			"name": "ContactId",
			"required": true,
			"description": "The identifier of the contact.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Contact"
					]
				}
			}
		},
		{
			"displayName": "POST /contacts/{InstanceId}/{ContactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Contact Id",
			"name": "ContactId",
			"required": true,
			"description": "The identifier of the contact. This is the identifier of the contact associated with the first interaction with your contact center.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the contact.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the contact.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "References",
			"name": "References",
			"type": "json",
			"default": "{}",
			"description": "Well-formed data on contact, shown to agents on Contact Control Panel (CCP).",
			"routing": {
				"send": {
					"property": "References",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/attribute/{AttributeType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "Attribute Type",
			"name": "AttributeType",
			"required": true,
			"description": "The type of attribute.",
			"default": "INBOUND_CALLS",
			"type": "options",
			"options": [
				{
					"name": "INBOUND CALLS",
					"value": "INBOUND_CALLS"
				},
				{
					"name": "OUTBOUND CALLS",
					"value": "OUTBOUND_CALLS"
				},
				{
					"name": "CONTACTFLOW LOGS",
					"value": "CONTACTFLOW_LOGS"
				},
				{
					"name": "CONTACT LENS",
					"value": "CONTACT_LENS"
				},
				{
					"name": "AUTO RESOLVE BEST VOICES",
					"value": "AUTO_RESOLVE_BEST_VOICES"
				},
				{
					"name": "USE CUSTOM TTS VOICES",
					"value": "USE_CUSTOM_TTS_VOICES"
				},
				{
					"name": "EARLY MEDIA",
					"value": "EARLY_MEDIA"
				},
				{
					"name": "MULTI PARTY CONFERENCE",
					"value": "MULTI_PARTY_CONFERENCE"
				},
				{
					"name": "HIGH VOLUME OUTBOUND",
					"value": "HIGH_VOLUME_OUTBOUND"
				},
				{
					"name": "ENHANCED CONTACT MONITORING",
					"value": "ENHANCED_CONTACT_MONITORING"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "POST /instance/{InstanceId}/attribute/{AttributeType}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "Attribute Type",
			"name": "AttributeType",
			"required": true,
			"description": "<p>The type of attribute.</p> <note> <p>Only allowlisted customers can consume USE_CUSTOM_TTS_VOICES. To access this feature, contact Amazon Web Services Support for allowlisting.</p> </note>",
			"default": "INBOUND_CALLS",
			"type": "options",
			"options": [
				{
					"name": "INBOUND CALLS",
					"value": "INBOUND_CALLS"
				},
				{
					"name": "OUTBOUND CALLS",
					"value": "OUTBOUND_CALLS"
				},
				{
					"name": "CONTACTFLOW LOGS",
					"value": "CONTACTFLOW_LOGS"
				},
				{
					"name": "CONTACT LENS",
					"value": "CONTACT_LENS"
				},
				{
					"name": "AUTO RESOLVE BEST VOICES",
					"value": "AUTO_RESOLVE_BEST_VOICES"
				},
				{
					"name": "USE CUSTOM TTS VOICES",
					"value": "USE_CUSTOM_TTS_VOICES"
				},
				{
					"name": "EARLY MEDIA",
					"value": "EARLY_MEDIA"
				},
				{
					"name": "MULTI PARTY CONFERENCE",
					"value": "MULTI_PARTY_CONFERENCE"
				},
				{
					"name": "HIGH VOLUME OUTBOUND",
					"value": "HIGH_VOLUME_OUTBOUND"
				},
				{
					"name": "ENHANCED CONTACT MONITORING",
					"value": "ENHANCED_CONTACT_MONITORING"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Attribute"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "Value",
			"type": "string",
			"default": "",
			"description": "The value for the attribute. Maximum character limit is 100. ",
			"routing": {
				"send": {
					"property": "Value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Attribute"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/storage-config/{AssociationId}#resourceType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Association Id",
			"name": "AssociationId",
			"required": true,
			"description": "The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "resourceType",
			"required": true,
			"description": "A valid resource type.",
			"default": "CHAT_TRANSCRIPTS",
			"type": "options",
			"options": [
				{
					"name": "CHAT TRANSCRIPTS",
					"value": "CHAT_TRANSCRIPTS"
				},
				{
					"name": "CALL RECORDINGS",
					"value": "CALL_RECORDINGS"
				},
				{
					"name": "SCHEDULED REPORTS",
					"value": "SCHEDULED_REPORTS"
				},
				{
					"name": "MEDIA STREAMS",
					"value": "MEDIA_STREAMS"
				},
				{
					"name": "CONTACT TRACE RECORDS",
					"value": "CONTACT_TRACE_RECORDS"
				},
				{
					"name": "AGENT EVENTS",
					"value": "AGENT_EVENTS"
				},
				{
					"name": "REAL TIME CONTACT ANALYSIS SEGMENTS",
					"value": "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS"
				},
				{
					"name": "ATTACHMENTS",
					"value": "ATTACHMENTS"
				},
				{
					"name": "CONTACT EVALUATIONS",
					"value": "CONTACT_EVALUATIONS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/storage-config/{AssociationId}#resourceType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Association Id",
			"name": "AssociationId",
			"required": true,
			"description": "The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "resourceType",
			"required": true,
			"description": "A valid resource type.",
			"default": "CHAT_TRANSCRIPTS",
			"type": "options",
			"options": [
				{
					"name": "CHAT TRANSCRIPTS",
					"value": "CHAT_TRANSCRIPTS"
				},
				{
					"name": "CALL RECORDINGS",
					"value": "CALL_RECORDINGS"
				},
				{
					"name": "SCHEDULED REPORTS",
					"value": "SCHEDULED_REPORTS"
				},
				{
					"name": "MEDIA STREAMS",
					"value": "MEDIA_STREAMS"
				},
				{
					"name": "CONTACT TRACE RECORDS",
					"value": "CONTACT_TRACE_RECORDS"
				},
				{
					"name": "AGENT EVENTS",
					"value": "AGENT_EVENTS"
				},
				{
					"name": "REAL TIME CONTACT ANALYSIS SEGMENTS",
					"value": "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS"
				},
				{
					"name": "ATTACHMENTS",
					"value": "ATTACHMENTS"
				},
				{
					"name": "CONTACT EVALUATIONS",
					"value": "CONTACT_EVALUATIONS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "POST /instance/{InstanceId}/storage-config/{AssociationId}#resourceType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Association Id",
			"name": "AssociationId",
			"required": true,
			"description": "The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "resourceType",
			"required": true,
			"description": "A valid resource type.",
			"default": "CHAT_TRANSCRIPTS",
			"type": "options",
			"options": [
				{
					"name": "CHAT TRANSCRIPTS",
					"value": "CHAT_TRANSCRIPTS"
				},
				{
					"name": "CALL RECORDINGS",
					"value": "CALL_RECORDINGS"
				},
				{
					"name": "SCHEDULED REPORTS",
					"value": "SCHEDULED_REPORTS"
				},
				{
					"name": "MEDIA STREAMS",
					"value": "MEDIA_STREAMS"
				},
				{
					"name": "CONTACT TRACE RECORDS",
					"value": "CONTACT_TRACE_RECORDS"
				},
				{
					"name": "AGENT EVENTS",
					"value": "AGENT_EVENTS"
				},
				{
					"name": "REAL TIME CONTACT ANALYSIS SEGMENTS",
					"value": "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS"
				},
				{
					"name": "ATTACHMENTS",
					"value": "ATTACHMENTS"
				},
				{
					"name": "CONTACT EVALUATIONS",
					"value": "CONTACT_EVALUATIONS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Storage Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Storage Config",
			"name": "StorageConfig",
			"type": "json",
			"default": "{\n  \"StorageType\": {},\n  \"S3Config\": {},\n  \"KinesisVideoStreamConfig\": {},\n  \"KinesisStreamConfig\": {},\n  \"KinesisFirehoseConfig\": {}\n}",
			"description": "The storage configuration for the instance.",
			"routing": {
				"send": {
					"property": "StorageConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Instance Storage Config"
					]
				}
			}
		},
		{
			"displayName": "GET /phone-number/{PhoneNumberId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Id",
			"name": "PhoneNumberId",
			"required": true,
			"description": "A unique identifier for the phone number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Phone Number"
					]
				}
			}
		},
		{
			"displayName": "DELETE /phone-number/{PhoneNumberId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Id",
			"name": "PhoneNumberId",
			"required": true,
			"description": "A unique identifier for the phone number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "clientToken",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Release Phone Number"
					]
				}
			}
		},
		{
			"displayName": "PUT /phone-number/{PhoneNumberId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Id",
			"name": "PhoneNumberId",
			"required": true,
			"description": "A unique identifier for the phone number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Phone Number"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Arn",
			"name": "TargetArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.",
			"routing": {
				"send": {
					"property": "TargetArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Phone Number"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Phone Number"
					]
				}
			}
		},
		{
			"displayName": "GET /queues/{InstanceId}/{QueueId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Queue"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Queue"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Queue"
					]
				}
			}
		},
		{
			"displayName": "GET /routing-profiles/{InstanceId}/{RoutingProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /user-hierarchy-structure/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Hierarchy Structure"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Hierarchy Structure"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User Hierarchy Structure"
					]
				}
			}
		},
		{
			"displayName": "POST /user-hierarchy-structure/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Structure"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Structure"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Hierarchy Structure",
			"name": "HierarchyStructure",
			"type": "json",
			"default": "{\n  \"LevelOne\": {\n    \"Name\": {}\n  },\n  \"LevelTwo\": {},\n  \"LevelThree\": {},\n  \"LevelFour\": {},\n  \"LevelFive\": {}\n}",
			"description": "Contains information about the level hierarchy to update.",
			"routing": {
				"send": {
					"property": "HierarchyStructure",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Structure"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Structure"
					]
				}
			}
		},
		{
			"displayName": "GET /vocabulary/{InstanceId}/{VocabularyId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Vocabulary Id",
			"name": "VocabularyId",
			"required": true,
			"description": "The identifier of the custom vocabulary.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Vocabulary"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/approved-origin#origin",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approved Origin"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approved Origin"
					]
				}
			}
		},
		{
			"displayName": "Origin",
			"name": "origin",
			"required": true,
			"description": "The domain URL of the integrated application.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "origin",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approved Origin"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Approved Origin"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/lambda-function#functionArn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lambda Function"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance..",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lambda Function"
					]
				}
			}
		},
		{
			"displayName": "Function Arn",
			"name": "functionArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the Lambda function being disassociated.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "functionArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lambda Function"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lambda Function"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/lex-bot#botName&lexRegion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "Bot Name",
			"name": "botName",
			"required": true,
			"description": "The name of the Amazon Lex bot. Maximum character limit of 50.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "botName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "Lex Region",
			"name": "lexRegion",
			"required": true,
			"description": "The Amazon Web Services Region in which the Amazon Lex bot has been created.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "lexRegion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Lex Bot"
					]
				}
			}
		},
		{
			"displayName": "DELETE /phone-number/{PhoneNumberId}/contact-flow#instanceId",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Id",
			"name": "PhoneNumberId",
			"required": true,
			"description": "A unique identifier for the phone number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "instanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "instanceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Phone Number Contact Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /queues/{InstanceId}/{QueueId}/disassociate-quick-connects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Queue Quick Connects"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quick Connect Ids",
			"name": "QuickConnectIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The quick connects to disassociate from the queue.",
			"routing": {
				"send": {
					"property": "QuickConnectIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "POST /routing-profiles/{InstanceId}/{RoutingProfileId}/disassociate-queues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Routing Profile Queues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Queue References",
			"name": "QueueReferences",
			"type": "json",
			"default": "[\n  {\n    \"Channel\": {}\n  }\n]",
			"description": "The queues to disassociate from this routing profile.",
			"routing": {
				"send": {
					"property": "QueueReferences",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "DELETE /instance/{InstanceId}/security-key/{AssociationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Security Key"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Security Key"
					]
				}
			}
		},
		{
			"displayName": "Association Id",
			"name": "AssociationId",
			"required": true,
			"description": "The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Security Key"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Security Key"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{InstanceId}/{UserId}/contact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dismiss User Contact"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dismiss User Contact"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dismiss User Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dismiss User Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Dismiss User Contact"
					]
				}
			}
		},
		{
			"displayName": "GET /contact/attributes/{InstanceId}/{InitialContactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Attributes"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Attributes"
					]
				}
			}
		},
		{
			"displayName": "Initial Contact Id",
			"name": "InitialContactId",
			"required": true,
			"description": "The identifier of the initial contact.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Contact Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /metrics/current/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "{\n  \"Queues\": [\n    null\n  ],\n  \"Channels\": {},\n  \"RoutingProfiles\": {}\n}",
			"description": "Contains the filter to apply when retrieving metrics.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Groupings",
			"name": "Groupings",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The grouping applied to the metrics returned. For example, when grouped by <code>QUEUE</code>, the metrics returned apply to each queue rather than aggregated for all queues. </p> <ul> <li> <p>If you group by <code>CHANNEL</code>, you should include a Channels filter. VOICE, CHAT, and TASK channels are supported.</p> </li> <li> <p>If you group by <code>ROUTING_PROFILE</code>, you must include either a queue or routing profile filter. In addition, a routing profile filter is required for metrics <code>CONTACTS_SCHEDULED</code>, <code>CONTACTS_IN_QUEUE</code>, and <code> OLDEST_CONTACT_AGE</code>.</p> </li> <li> <p>If no <code>Grouping</code> is included in the request, a summary of metrics is returned.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Groupings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Current Metrics",
			"name": "CurrentMetrics",
			"type": "json",
			"default": "[\n  {\n    \"Unit\": {}\n  }\n]",
			"description": "<p>The metrics to retrieve. Specify the name and unit for each metric. The following metrics are available. For a description of all the metrics, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html\">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <dl> <dt>AGENTS_AFTER_CONTACT_WORK</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#aftercallwork-real-time\">ACW</a> </p> </dd> <dt>AGENTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#available-real-time\">Available</a> </p> </dd> <dt>AGENTS_ERROR</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#error-real-time\">Error</a> </p> </dd> <dt>AGENTS_NON_PRODUCTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#non-productive-time-real-time\">NPT (Non-Productive Time)</a> </p> </dd> <dt>AGENTS_ON_CALL</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time\">On contact</a> </p> </dd> <dt>AGENTS_ON_CONTACT</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time\">On contact</a> </p> </dd> <dt>AGENTS_ONLINE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#online-real-time\">Online</a> </p> </dd> <dt>AGENTS_STAFFED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#staffed-real-time\">Staffed</a> </p> </dd> <dt>CONTACTS_IN_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#in-queue-real-time\">In queue</a> </p> </dd> <dt>CONTACTS_SCHEDULED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#scheduled-real-time\">Scheduled</a> </p> </dd> <dt>OLDEST_CONTACT_AGE</dt> <dd> <p>Unit: SECONDS</p> <p>When you use groupings, Unit says SECONDS and the Value is returned in SECONDS. </p> <p>When you do not use groupings, Unit says SECONDS but the Value is returned in MILLISECONDS. For example, if you get a response like this:</p> <p> <code>{ \"Metric\": { \"Name\": \"OLDEST_CONTACT_AGE\", \"Unit\": \"SECONDS\" }, \"Value\": 24113.0 </code>}</p> <p>The actual OLDEST_CONTACT_AGE is 24 seconds.</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#oldest-real-time\">Oldest</a> </p> </dd> <dt>SLOTS_ACTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#active-real-time\">Active</a> </p> </dd> <dt>SLOTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#availability-real-time\">Availability</a> </p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "CurrentMetrics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "<p>The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.</p> <p>The token expires after 5 minutes from the time it is created. Subsequent requests that use the token must use the same request parameters as the request that generated the token.</p>",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Sort Criteria",
			"name": "SortCriteria",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "<p>The way to sort the resulting response based on metrics. You can enter one sort criteria. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.</p> <p>Note the following:</p> <ul> <li> <p>Sorting on <code>SLOTS_ACTIVE</code> and <code>SLOTS_AVAILABLE</code> is not supported.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SortCriteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /metrics/userdata/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "{\n  \"Queues\": [\n    null\n  ],\n  \"ContactFilter\": {},\n  \"RoutingProfiles\": {},\n  \"Agents\": {},\n  \"UserHierarchyGroups\": {}\n}",
			"description": "A filter for the user data.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Current User Data"
					]
				}
			}
		},
		{
			"displayName": "GET /user/federate/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Federation Token"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Federation Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Federation Token"
					]
				}
			}
		},
		{
			"displayName": "POST /metrics/historical/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "<p>The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be specified using a multiple of 5 minutes, such as 10:05, 10:10, 10:15.</p> <p>The start time cannot be earlier than 24 hours before the time of the request. Historical metrics are available only for 24 hours.</p>",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be specified using an interval of 5 minutes, such as 11:00, 11:05, 11:10, and must be later than the start time timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "{\n  \"Queues\": [\n    null\n  ],\n  \"Channels\": {},\n  \"RoutingProfiles\": {}\n}",
			"description": "Contains the filter to apply when retrieving metrics.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Groupings",
			"name": "Groupings",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The grouping applied to the metrics returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values returned apply to the metrics for each queue rather than aggregated for all queues.</p> <p>If no grouping is specified, a summary of metrics for all queues is returned.</p>",
			"routing": {
				"send": {
					"property": "Groupings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Historical Metrics",
			"name": "HistoricalMetrics",
			"type": "json",
			"default": "[\n  {\n    \"Threshold\": {},\n    \"Statistic\": {},\n    \"Unit\": {}\n  }\n]",
			"description": "<p>The metrics to retrieve. Specify the name, unit, and statistic for each metric. The following historical metrics are available. For a description of each metric, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html\">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <note> <p>This API does not support a contacts incoming metric (there's no CONTACTS_INCOMING metric missing from the documented list). </p> </note> <dl> <dt>ABANDON_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>API_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CALLBACK_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_AGENT_HUNG_UP_FIRST</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_CONSULTED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_INCOMING</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_OUTBOUND</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_MISSED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>HANDLE_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>OCCUPANCY</dt> <dd> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> </dd> <dt>QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>QUEUED_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: MAX</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for \"Less than\"). </p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "HistoricalMetrics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data"
					]
				}
			}
		},
		{
			"displayName": "POST /metrics/data",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the resource. This includes the <code>instanceId</code> an Amazon Connect instance.",
			"routing": {
				"send": {
					"property": "ResourceArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Start Time",
			"name": "StartTime",
			"type": "string",
			"default": "",
			"description": "The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be before the end time timestamp. The time range between the start and end time must be less than 24 hours. The start time cannot be earlier than 14 days before the time of the request. Historical metrics are available for 14 days.",
			"routing": {
				"send": {
					"property": "StartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "End Time",
			"name": "EndTime",
			"type": "string",
			"default": "",
			"description": "<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be later than the start time timestamp. It cannot be later than the current timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>",
			"routing": {
				"send": {
					"property": "EndTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "[\n  {\n    \"FilterValues\": {}\n  }\n]",
			"description": "<p>The filters to apply to returned metrics. You can filter on the following resources:</p> <ul> <li> <p>Queues</p> </li> <li> <p>Routing profiles</p> </li> <li> <p>Agents</p> </li> <li> <p>Channels</p> </li> <li> <p>User hierarchy groups</p> </li> </ul> <p>At least one filter must be passed from queues, routing profiles, agents, or user hierarchy groups.</p> <p>To filter by phone number, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/create-historical-metrics-report.html\">Create a historical metrics report</a> in the <i>Amazon Connect Administrator's Guide</i>.</p> <p>Note the following limits:</p> <ul> <li> <p> <b>Filter keys</b>: A maximum of 5 filter keys are supported in a single request. Valid filter keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p> </li> <li> <p> <b>Filter values</b>: A maximum of 100 filter values are supported in a single request. For example, a <code>GetMetricDataV2</code> request can filter by 50 queues, 35 agents, and 15 routing profiles for a total of 100 filter values. <code>VOICE</code>, <code>CHAT</code>, and <code>TASK</code> are valid <code>filterValue</code> for the <code>CHANNEL</code> filter key.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"displayName": "Groupings",
			"name": "Groupings",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The grouping applied to the metrics that are returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values that are returned apply to the metrics for each queue. They are not aggregated for all queues.</p> <p>If no grouping is specified, a summary of all metrics is returned.</p> <p>Valid grouping keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p>",
			"routing": {
				"send": {
					"property": "Groupings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metrics",
			"name": "Metrics",
			"type": "json",
			"default": "[\n  {\n    \"Threshold\": {},\n    \"MetricFilters\": {}\n  }\n]",
			"description": "<p>The metrics to retrieve. Specify the name, groupings, and filters for each metric. The following historical metrics are available. For a description of each metric, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html\">Historical metrics definitions</a> in the <i>Amazon Connect Administrator's Guide</i>.</p> <dl> <dt>AGENT_ADHERENT_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region\">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_NON_RESPONSE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_OCCUPANCY</dt> <dd> <p>Unit: Percentage</p> <p>Valid groupings and filters: Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_SCHEDULE_ADHERENCE</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region\">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AGENT_SCHEDULED_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region\">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_ABANDON_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AGENT_CONNECTING_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>. For now, this metric only supports the following as <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HANDLE_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>AVG_QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_CREATED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_BY_AGENT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>MAX_QUEUED_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for \"Less than\"). </p> </dd> <dt>SUM_CONTACTS_ANSWERED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for \"Less than\"). </p> </dd> <dt>SUM_CONTACTS_ABANDONED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for \"Less than\"). </p> </dd> <dt>SUM_CONTACTS_DISCONNECTED </dt> <dd> <p>Valid metric filter key: <code>DISCONNECT_REASON</code> </p> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>SUM_RETRY_CALLBACK_ATTEMPTS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "Metrics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Metric Data V 2"
					]
				}
			}
		},
		{
			"displayName": "GET /traffic-distribution/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Distribution"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "Id",
			"required": true,
			"description": "The identifier of the traffic distribution group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Distribution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Traffic Distribution"
					]
				}
			}
		},
		{
			"displayName": "PUT /traffic-distribution/{Id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Distribution"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "Id",
			"required": true,
			"description": "The identifier of the traffic distribution group. This can be the ID or the ARN if the API is being called in the Region where the traffic distribution group was created. The ARN must be provided if the call is from the replicated Region.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Distribution"
					]
				}
			}
		},
		{
			"displayName": "Telephony Config",
			"name": "TelephonyConfig",
			"type": "json",
			"default": "{\n  \"Distributions\": [\n    {\n      \"Region\": {},\n      \"Percentage\": {}\n    }\n  ]\n}",
			"description": "The distribution of traffic between the instance and its replicas.",
			"routing": {
				"send": {
					"property": "TelephonyConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Distribution"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Traffic Distribution"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/approved-origins",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approved Origins"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approved Origins"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approved Origins"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approved Origins"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approved Origins"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approved Origins"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Approved Origins"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/bots#lexVersion",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "Lex Version",
			"name": "lexVersion",
			"required": true,
			"description": "The version of Amazon Lex or Amazon Lex V2.",
			"default": "V1",
			"type": "options",
			"options": [
				{
					"name": "V 1",
					"value": "V1"
				},
				{
					"name": "V 2",
					"value": "V2"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "lexVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Bots"
					]
				}
			}
		},
		{
			"displayName": "GET /contact-flow-modules-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"description": "The state of the flow module.",
			"default": "ACTIVE",
			"type": "options",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "ARCHIVED",
					"value": "ARCHIVED"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flow Modules"
					]
				}
			}
		},
		{
			"displayName": "GET /contact-flows-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Types",
			"name": "contactFlowTypes",
			"description": "The type of flow.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "contactFlowTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact Flows"
					]
				}
			}
		},
		{
			"displayName": "GET /contact/references/{InstanceId}/{ContactId}#referenceTypes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact References"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact References"
					]
				}
			}
		},
		{
			"displayName": "Contact Id",
			"name": "ContactId",
			"required": true,
			"description": "The identifier of the initial contact.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact References"
					]
				}
			}
		},
		{
			"displayName": "Reference Types",
			"name": "referenceTypes",
			"required": true,
			"description": "The type of reference.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "referenceTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact References"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "<p>The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.</p> <important> <p>This is not expected to be set, because the value returned in the previous response is always null.</p> </important>",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact References"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact References"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Contact References"
					]
				}
			}
		},
		{
			"displayName": "POST /default-vocabulary-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "ar-AE",
			"description": "The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html\">What is Amazon Transcribe?</a> ",
			"options": [
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Default Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "GET /hours-of-operations-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hours Of Operations"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hours Of Operations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hours Of Operations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hours Of Operations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hours Of Operations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hours Of Operations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Hours Of Operations"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/attributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Attributes"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Attributes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Attributes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Attributes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Attributes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Attributes"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/storage-configs#resourceType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "resourceType",
			"required": true,
			"description": "A valid resource type.",
			"default": "CHAT_TRANSCRIPTS",
			"type": "options",
			"options": [
				{
					"name": "CHAT TRANSCRIPTS",
					"value": "CHAT_TRANSCRIPTS"
				},
				{
					"name": "CALL RECORDINGS",
					"value": "CALL_RECORDINGS"
				},
				{
					"name": "SCHEDULED REPORTS",
					"value": "SCHEDULED_REPORTS"
				},
				{
					"name": "MEDIA STREAMS",
					"value": "MEDIA_STREAMS"
				},
				{
					"name": "CONTACT TRACE RECORDS",
					"value": "CONTACT_TRACE_RECORDS"
				},
				{
					"name": "AGENT EVENTS",
					"value": "AGENT_EVENTS"
				},
				{
					"name": "REAL TIME CONTACT ANALYSIS SEGMENTS",
					"value": "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS"
				},
				{
					"name": "ATTACHMENTS",
					"value": "ATTACHMENTS"
				},
				{
					"name": "CONTACT EVALUATIONS",
					"value": "CONTACT_EVALUATIONS"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Instance Storage Configs"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/lambda-functions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lambda Functions"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lambda Functions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lambda Functions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lambda Functions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lambda Functions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lambda Functions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lambda Functions"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/lex-bots",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lex Bots"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lex Bots"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lex Bots"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. If no value is specified, the default is 10. ",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lex Bots"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lex Bots"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lex Bots"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Lex Bots"
					]
				}
			}
		},
		{
			"displayName": "GET /phone-numbers-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Types",
			"name": "phoneNumberTypes",
			"description": "The type of phone number.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "phoneNumberTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Country Codes",
			"name": "phoneNumberCountryCodes",
			"description": "The ISO country code.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "phoneNumberCountryCodes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "POST /phone-number/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Target Arn",
			"name": "TargetArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.",
			"routing": {
				"send": {
					"property": "TargetArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Country Codes",
			"name": "PhoneNumberCountryCodes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The ISO country code.",
			"routing": {
				"send": {
					"property": "PhoneNumberCountryCodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Types",
			"name": "PhoneNumberTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The type of phone number.",
			"routing": {
				"send": {
					"property": "PhoneNumberTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Prefix",
			"name": "PhoneNumberPrefix",
			"type": "string",
			"default": "",
			"description": "The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.",
			"routing": {
				"send": {
					"property": "PhoneNumberPrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Phone Numbers V 2"
					]
				}
			}
		},
		{
			"displayName": "GET /prompts-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Prompts"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Prompts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Prompts"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Prompts"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Prompts"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Prompts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Prompts"
					]
				}
			}
		},
		{
			"displayName": "GET /queues/{InstanceId}/{QueueId}/quick-connects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queue Quick Connects"
					]
				}
			}
		},
		{
			"displayName": "GET /queues-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Queue Types",
			"name": "queueTypes",
			"description": "The type of queue.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "queueTypes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Queues"
					]
				}
			}
		},
		{
			"displayName": "GET /routing-profiles/{InstanceId}/{RoutingProfileId}/queues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "POST /routing-profiles/{InstanceId}/{RoutingProfileId}/queues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Queues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Queue Configs",
			"name": "QueueConfigs",
			"type": "json",
			"default": "[\n  {\n    \"QueueReference\": {\n      \"QueueId\": {},\n      \"Channel\": {}\n    },\n    \"Priority\": {},\n    \"Delay\": {}\n  }\n]",
			"description": "The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.",
			"routing": {
				"send": {
					"property": "QueueConfigs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Queues"
					]
				}
			}
		},
		{
			"displayName": "GET /routing-profiles-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "GET /instance/{InstanceId}/security-keys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Keys"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Keys"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Keys"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Keys"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Keys"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Keys"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Keys"
					]
				}
			}
		},
		{
			"displayName": "GET /security-profiles-permissions/{InstanceId}/{SecurityProfileId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "Security Profile Id",
			"name": "SecurityProfileId",
			"required": true,
			"description": "The identifier for the security profle.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profile Permissions"
					]
				}
			}
		},
		{
			"displayName": "GET /security-profiles-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource. All Amazon Connect resources (instances, queues, flows, routing profiles, etc) have an ARN. To locate the ARN for an instance, for example, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">Find your Amazon Connect instance ID/ARN</a>. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{resourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "The tags used to organize, track, or control access for this resource. For example, { \"tags\": {\"key1\":\"value1\", \"key2\":\"value2\"} }.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "GET /traffic-distribution-groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Distribution Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Distribution Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Distribution Groups"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "instanceId",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "instanceId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Distribution Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Distribution Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Distribution Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Traffic Distribution Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /user-hierarchy-groups-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Hierarchy Groups"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Hierarchy Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Hierarchy Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Hierarchy Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Hierarchy Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Hierarchy Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List User Hierarchy Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /users-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return per page. The default MaxResult size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/monitor",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Monitor Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Monitor Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Monitor Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Id",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier of the user account.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Monitor Contact"
					]
				}
			}
		},
		{
			"displayName": "Allowed Monitor Capabilities",
			"name": "AllowedMonitorCapabilities",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.",
			"routing": {
				"send": {
					"property": "AllowedMonitorCapabilities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Monitor Contact"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Monitor Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Monitor Contact"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/{InstanceId}/{UserId}/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put User Status"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put User Status"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put User Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Agent Status Id",
			"name": "AgentStatusId",
			"type": "string",
			"default": "",
			"description": "The identifier of the agent status.",
			"routing": {
				"send": {
					"property": "AgentStatusId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put User Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put User Status"
					]
				}
			}
		},
		{
			"displayName": "POST /instance/{InstanceId}/replicate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Replicate Instance"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. You can provide the <code>InstanceId</code>, or the entire ARN.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Replicate Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replica Region",
			"name": "ReplicaRegion",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services Region where to replicate the Amazon Connect instance.",
			"routing": {
				"send": {
					"property": "ReplicaRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Replicate Instance"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Replicate Instance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Replica Alias",
			"name": "ReplicaAlias",
			"type": "string",
			"default": "",
			"description": "The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.",
			"routing": {
				"send": {
					"property": "ReplicaAlias",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Replicate Instance"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Replicate Instance"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/resume-recording",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Initial Contact Id",
			"name": "InitialContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.",
			"routing": {
				"send": {
					"property": "InitialContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Resume Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /phone-number/search-available",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Arn",
			"name": "TargetArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.",
			"routing": {
				"send": {
					"property": "TargetArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone Number Country Code",
			"name": "PhoneNumberCountryCode",
			"type": "options",
			"default": "AF",
			"description": "The ISO country code.",
			"options": [
				{
					"name": "AF",
					"value": "AF"
				},
				{
					"name": "AL",
					"value": "AL"
				},
				{
					"name": "DZ",
					"value": "DZ"
				},
				{
					"name": "AS",
					"value": "AS"
				},
				{
					"name": "AD",
					"value": "AD"
				},
				{
					"name": "AO",
					"value": "AO"
				},
				{
					"name": "AI",
					"value": "AI"
				},
				{
					"name": "AQ",
					"value": "AQ"
				},
				{
					"name": "AG",
					"value": "AG"
				},
				{
					"name": "AR",
					"value": "AR"
				},
				{
					"name": "AM",
					"value": "AM"
				},
				{
					"name": "AW",
					"value": "AW"
				},
				{
					"name": "AU",
					"value": "AU"
				},
				{
					"name": "AT",
					"value": "AT"
				},
				{
					"name": "AZ",
					"value": "AZ"
				},
				{
					"name": "BS",
					"value": "BS"
				},
				{
					"name": "BH",
					"value": "BH"
				},
				{
					"name": "BD",
					"value": "BD"
				},
				{
					"name": "BB",
					"value": "BB"
				},
				{
					"name": "BY",
					"value": "BY"
				},
				{
					"name": "BE",
					"value": "BE"
				},
				{
					"name": "BZ",
					"value": "BZ"
				},
				{
					"name": "BJ",
					"value": "BJ"
				},
				{
					"name": "BM",
					"value": "BM"
				},
				{
					"name": "BT",
					"value": "BT"
				},
				{
					"name": "BO",
					"value": "BO"
				},
				{
					"name": "BA",
					"value": "BA"
				},
				{
					"name": "BW",
					"value": "BW"
				},
				{
					"name": "BR",
					"value": "BR"
				},
				{
					"name": "IO",
					"value": "IO"
				},
				{
					"name": "VG",
					"value": "VG"
				},
				{
					"name": "BN",
					"value": "BN"
				},
				{
					"name": "BG",
					"value": "BG"
				},
				{
					"name": "BF",
					"value": "BF"
				},
				{
					"name": "BI",
					"value": "BI"
				},
				{
					"name": "KH",
					"value": "KH"
				},
				{
					"name": "CM",
					"value": "CM"
				},
				{
					"name": "CA",
					"value": "CA"
				},
				{
					"name": "CV",
					"value": "CV"
				},
				{
					"name": "KY",
					"value": "KY"
				},
				{
					"name": "CF",
					"value": "CF"
				},
				{
					"name": "TD",
					"value": "TD"
				},
				{
					"name": "CL",
					"value": "CL"
				},
				{
					"name": "CN",
					"value": "CN"
				},
				{
					"name": "CX",
					"value": "CX"
				},
				{
					"name": "CC",
					"value": "CC"
				},
				{
					"name": "CO",
					"value": "CO"
				},
				{
					"name": "KM",
					"value": "KM"
				},
				{
					"name": "CK",
					"value": "CK"
				},
				{
					"name": "CR",
					"value": "CR"
				},
				{
					"name": "HR",
					"value": "HR"
				},
				{
					"name": "CU",
					"value": "CU"
				},
				{
					"name": "CW",
					"value": "CW"
				},
				{
					"name": "CY",
					"value": "CY"
				},
				{
					"name": "CZ",
					"value": "CZ"
				},
				{
					"name": "CD",
					"value": "CD"
				},
				{
					"name": "DK",
					"value": "DK"
				},
				{
					"name": "DJ",
					"value": "DJ"
				},
				{
					"name": "DM",
					"value": "DM"
				},
				{
					"name": "DO",
					"value": "DO"
				},
				{
					"name": "TL",
					"value": "TL"
				},
				{
					"name": "EC",
					"value": "EC"
				},
				{
					"name": "EG",
					"value": "EG"
				},
				{
					"name": "SV",
					"value": "SV"
				},
				{
					"name": "GQ",
					"value": "GQ"
				},
				{
					"name": "ER",
					"value": "ER"
				},
				{
					"name": "EE",
					"value": "EE"
				},
				{
					"name": "ET",
					"value": "ET"
				},
				{
					"name": "FK",
					"value": "FK"
				},
				{
					"name": "FO",
					"value": "FO"
				},
				{
					"name": "FJ",
					"value": "FJ"
				},
				{
					"name": "FI",
					"value": "FI"
				},
				{
					"name": "FR",
					"value": "FR"
				},
				{
					"name": "PF",
					"value": "PF"
				},
				{
					"name": "GA",
					"value": "GA"
				},
				{
					"name": "GM",
					"value": "GM"
				},
				{
					"name": "GE",
					"value": "GE"
				},
				{
					"name": "DE",
					"value": "DE"
				},
				{
					"name": "GH",
					"value": "GH"
				},
				{
					"name": "GI",
					"value": "GI"
				},
				{
					"name": "GR",
					"value": "GR"
				},
				{
					"name": "GL",
					"value": "GL"
				},
				{
					"name": "GD",
					"value": "GD"
				},
				{
					"name": "GU",
					"value": "GU"
				},
				{
					"name": "GT",
					"value": "GT"
				},
				{
					"name": "GG",
					"value": "GG"
				},
				{
					"name": "GN",
					"value": "GN"
				},
				{
					"name": "GW",
					"value": "GW"
				},
				{
					"name": "GY",
					"value": "GY"
				},
				{
					"name": "HT",
					"value": "HT"
				},
				{
					"name": "HN",
					"value": "HN"
				},
				{
					"name": "HK",
					"value": "HK"
				},
				{
					"name": "HU",
					"value": "HU"
				},
				{
					"name": "IS",
					"value": "IS"
				},
				{
					"name": "IN",
					"value": "IN"
				},
				{
					"name": "ID",
					"value": "ID"
				},
				{
					"name": "IR",
					"value": "IR"
				},
				{
					"name": "IQ",
					"value": "IQ"
				},
				{
					"name": "IE",
					"value": "IE"
				},
				{
					"name": "IM",
					"value": "IM"
				},
				{
					"name": "IL",
					"value": "IL"
				},
				{
					"name": "IT",
					"value": "IT"
				},
				{
					"name": "CI",
					"value": "CI"
				},
				{
					"name": "JM",
					"value": "JM"
				},
				{
					"name": "JP",
					"value": "JP"
				},
				{
					"name": "JE",
					"value": "JE"
				},
				{
					"name": "JO",
					"value": "JO"
				},
				{
					"name": "KZ",
					"value": "KZ"
				},
				{
					"name": "KE",
					"value": "KE"
				},
				{
					"name": "KI",
					"value": "KI"
				},
				{
					"name": "KW",
					"value": "KW"
				},
				{
					"name": "KG",
					"value": "KG"
				},
				{
					"name": "LA",
					"value": "LA"
				},
				{
					"name": "LV",
					"value": "LV"
				},
				{
					"name": "LB",
					"value": "LB"
				},
				{
					"name": "LS",
					"value": "LS"
				},
				{
					"name": "LR",
					"value": "LR"
				},
				{
					"name": "LY",
					"value": "LY"
				},
				{
					"name": "LI",
					"value": "LI"
				},
				{
					"name": "LT",
					"value": "LT"
				},
				{
					"name": "LU",
					"value": "LU"
				},
				{
					"name": "MO",
					"value": "MO"
				},
				{
					"name": "MK",
					"value": "MK"
				},
				{
					"name": "MG",
					"value": "MG"
				},
				{
					"name": "MW",
					"value": "MW"
				},
				{
					"name": "MY",
					"value": "MY"
				},
				{
					"name": "MV",
					"value": "MV"
				},
				{
					"name": "ML",
					"value": "ML"
				},
				{
					"name": "MT",
					"value": "MT"
				},
				{
					"name": "MH",
					"value": "MH"
				},
				{
					"name": "MR",
					"value": "MR"
				},
				{
					"name": "MU",
					"value": "MU"
				},
				{
					"name": "YT",
					"value": "YT"
				},
				{
					"name": "MX",
					"value": "MX"
				},
				{
					"name": "FM",
					"value": "FM"
				},
				{
					"name": "MD",
					"value": "MD"
				},
				{
					"name": "MC",
					"value": "MC"
				},
				{
					"name": "MN",
					"value": "MN"
				},
				{
					"name": "ME",
					"value": "ME"
				},
				{
					"name": "MS",
					"value": "MS"
				},
				{
					"name": "MA",
					"value": "MA"
				},
				{
					"name": "MZ",
					"value": "MZ"
				},
				{
					"name": "MM",
					"value": "MM"
				},
				{
					"name": "NA",
					"value": "NA"
				},
				{
					"name": "NR",
					"value": "NR"
				},
				{
					"name": "NP",
					"value": "NP"
				},
				{
					"name": "NL",
					"value": "NL"
				},
				{
					"name": "AN",
					"value": "AN"
				},
				{
					"name": "NC",
					"value": "NC"
				},
				{
					"name": "NZ",
					"value": "NZ"
				},
				{
					"name": "NI",
					"value": "NI"
				},
				{
					"name": "NE",
					"value": "NE"
				},
				{
					"name": "NG",
					"value": "NG"
				},
				{
					"name": "NU",
					"value": "NU"
				},
				{
					"name": "KP",
					"value": "KP"
				},
				{
					"name": "MP",
					"value": "MP"
				},
				{
					"name": "NO",
					"value": "NO"
				},
				{
					"name": "OM",
					"value": "OM"
				},
				{
					"name": "PK",
					"value": "PK"
				},
				{
					"name": "PW",
					"value": "PW"
				},
				{
					"name": "PA",
					"value": "PA"
				},
				{
					"name": "PG",
					"value": "PG"
				},
				{
					"name": "PY",
					"value": "PY"
				},
				{
					"name": "PE",
					"value": "PE"
				},
				{
					"name": "PH",
					"value": "PH"
				},
				{
					"name": "PN",
					"value": "PN"
				},
				{
					"name": "PL",
					"value": "PL"
				},
				{
					"name": "PT",
					"value": "PT"
				},
				{
					"name": "PR",
					"value": "PR"
				},
				{
					"name": "QA",
					"value": "QA"
				},
				{
					"name": "CG",
					"value": "CG"
				},
				{
					"name": "RE",
					"value": "RE"
				},
				{
					"name": "RO",
					"value": "RO"
				},
				{
					"name": "RU",
					"value": "RU"
				},
				{
					"name": "RW",
					"value": "RW"
				},
				{
					"name": "BL",
					"value": "BL"
				},
				{
					"name": "SH",
					"value": "SH"
				},
				{
					"name": "KN",
					"value": "KN"
				},
				{
					"name": "LC",
					"value": "LC"
				},
				{
					"name": "MF",
					"value": "MF"
				},
				{
					"name": "PM",
					"value": "PM"
				},
				{
					"name": "VC",
					"value": "VC"
				},
				{
					"name": "WS",
					"value": "WS"
				},
				{
					"name": "SM",
					"value": "SM"
				},
				{
					"name": "ST",
					"value": "ST"
				},
				{
					"name": "SA",
					"value": "SA"
				},
				{
					"name": "SN",
					"value": "SN"
				},
				{
					"name": "RS",
					"value": "RS"
				},
				{
					"name": "SC",
					"value": "SC"
				},
				{
					"name": "SL",
					"value": "SL"
				},
				{
					"name": "SG",
					"value": "SG"
				},
				{
					"name": "SX",
					"value": "SX"
				},
				{
					"name": "SK",
					"value": "SK"
				},
				{
					"name": "SI",
					"value": "SI"
				},
				{
					"name": "SB",
					"value": "SB"
				},
				{
					"name": "SO",
					"value": "SO"
				},
				{
					"name": "ZA",
					"value": "ZA"
				},
				{
					"name": "KR",
					"value": "KR"
				},
				{
					"name": "ES",
					"value": "ES"
				},
				{
					"name": "LK",
					"value": "LK"
				},
				{
					"name": "SD",
					"value": "SD"
				},
				{
					"name": "SR",
					"value": "SR"
				},
				{
					"name": "SJ",
					"value": "SJ"
				},
				{
					"name": "SZ",
					"value": "SZ"
				},
				{
					"name": "SE",
					"value": "SE"
				},
				{
					"name": "CH",
					"value": "CH"
				},
				{
					"name": "SY",
					"value": "SY"
				},
				{
					"name": "TW",
					"value": "TW"
				},
				{
					"name": "TJ",
					"value": "TJ"
				},
				{
					"name": "TZ",
					"value": "TZ"
				},
				{
					"name": "TH",
					"value": "TH"
				},
				{
					"name": "TG",
					"value": "TG"
				},
				{
					"name": "TK",
					"value": "TK"
				},
				{
					"name": "TO",
					"value": "TO"
				},
				{
					"name": "TT",
					"value": "TT"
				},
				{
					"name": "TN",
					"value": "TN"
				},
				{
					"name": "TR",
					"value": "TR"
				},
				{
					"name": "TM",
					"value": "TM"
				},
				{
					"name": "TC",
					"value": "TC"
				},
				{
					"name": "TV",
					"value": "TV"
				},
				{
					"name": "VI",
					"value": "VI"
				},
				{
					"name": "UG",
					"value": "UG"
				},
				{
					"name": "UA",
					"value": "UA"
				},
				{
					"name": "AE",
					"value": "AE"
				},
				{
					"name": "GB",
					"value": "GB"
				},
				{
					"name": "US",
					"value": "US"
				},
				{
					"name": "UY",
					"value": "UY"
				},
				{
					"name": "UZ",
					"value": "UZ"
				},
				{
					"name": "VU",
					"value": "VU"
				},
				{
					"name": "VA",
					"value": "VA"
				},
				{
					"name": "VE",
					"value": "VE"
				},
				{
					"name": "VN",
					"value": "VN"
				},
				{
					"name": "WF",
					"value": "WF"
				},
				{
					"name": "EH",
					"value": "EH"
				},
				{
					"name": "YE",
					"value": "YE"
				},
				{
					"name": "ZM",
					"value": "ZM"
				},
				{
					"name": "ZW",
					"value": "ZW"
				}
			],
			"routing": {
				"send": {
					"property": "PhoneNumberCountryCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone Number Type",
			"name": "PhoneNumberType",
			"type": "options",
			"default": "TOLL_FREE",
			"description": "The type of phone number.",
			"options": [
				{
					"name": "TOLL FREE",
					"value": "TOLL_FREE"
				},
				{
					"name": "DID",
					"value": "DID"
				}
			],
			"routing": {
				"send": {
					"property": "PhoneNumberType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Phone Number Prefix",
			"name": "PhoneNumberPrefix",
			"type": "string",
			"default": "",
			"description": "The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.",
			"routing": {
				"send": {
					"property": "PhoneNumberPrefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Available Phone Numbers"
					]
				}
			}
		},
		{
			"displayName": "POST /search-queues",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "Search Filter",
			"name": "SearchFilter",
			"type": "json",
			"default": "{\n  \"TagFilter\": {\n    \"OrConditions\": [\n      [\n        {\n          \"TagKey\": {},\n          \"TagValue\": {}\n        }\n      ]\n    ],\n    \"AndConditions\": {},\n    \"TagCondition\": {}\n  }\n}",
			"description": "Filters to be applied to search results.",
			"routing": {
				"send": {
					"property": "SearchFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "Search Criteria",
			"name": "SearchCriteria",
			"type": "json",
			"default": "{\n  \"OrConditions\": [\n    {\n      \"OrConditions\": {},\n      \"AndConditions\": {},\n      \"StringCondition\": {\n        \"FieldName\": {},\n        \"Value\": {},\n        \"ComparisonType\": {}\n      },\n      \"QueueTypeCondition\": {}\n    }\n  ],\n  \"AndConditions\": {},\n  \"StringCondition\": {},\n  \"QueueTypeCondition\": {}\n}",
			"description": "<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support \"contains\" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>",
			"routing": {
				"send": {
					"property": "SearchCriteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Queues"
					]
				}
			}
		},
		{
			"displayName": "POST /search-routing-profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Search Filter",
			"name": "SearchFilter",
			"type": "json",
			"default": "{\n  \"TagFilter\": {\n    \"OrConditions\": [\n      [\n        {\n          \"TagKey\": {},\n          \"TagValue\": {}\n        }\n      ]\n    ],\n    \"AndConditions\": {},\n    \"TagCondition\": {}\n  }\n}",
			"description": "Filters to be applied to search results.",
			"routing": {
				"send": {
					"property": "SearchFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Search Criteria",
			"name": "SearchCriteria",
			"type": "json",
			"default": "{\n  \"OrConditions\": [\n    {\n      \"OrConditions\": {},\n      \"AndConditions\": {},\n      \"StringCondition\": {\n        \"FieldName\": {},\n        \"Value\": {},\n        \"ComparisonType\": {}\n      }\n    }\n  ],\n  \"AndConditions\": {},\n  \"StringCondition\": {}\n}",
			"description": "<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support \"contains\" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>",
			"routing": {
				"send": {
					"property": "SearchCriteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Routing Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /search-security-profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Search Criteria",
			"name": "SearchCriteria",
			"type": "json",
			"default": "{\n  \"OrConditions\": [\n    {\n      \"OrConditions\": {},\n      \"AndConditions\": {},\n      \"StringCondition\": {\n        \"FieldName\": {},\n        \"Value\": {},\n        \"ComparisonType\": {}\n      }\n    }\n  ],\n  \"AndConditions\": {},\n  \"StringCondition\": {}\n}",
			"description": "<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support \"contains\" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>",
			"routing": {
				"send": {
					"property": "SearchCriteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Search Filter",
			"name": "SearchFilter",
			"type": "json",
			"default": "{\n  \"TagFilter\": {\n    \"OrConditions\": [\n      [\n        {\n          \"TagKey\": {},\n          \"TagValue\": {}\n        }\n      ]\n    ],\n    \"AndConditions\": {},\n    \"TagCondition\": {}\n  }\n}",
			"description": "Filters to be applied to search results.",
			"routing": {
				"send": {
					"property": "SearchFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "POST /search-users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Search Filter",
			"name": "SearchFilter",
			"type": "json",
			"default": "{\n  \"TagFilter\": {\n    \"OrConditions\": [\n      [\n        {\n          \"TagKey\": {},\n          \"TagValue\": {}\n        }\n      ]\n    ],\n    \"AndConditions\": {},\n    \"TagCondition\": {}\n  }\n}",
			"description": "Filters to be applied to search results.",
			"routing": {
				"send": {
					"property": "SearchFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Search Criteria",
			"name": "SearchCriteria",
			"type": "json",
			"default": "{\n  \"OrConditions\": [\n    {\n      \"OrConditions\": {},\n      \"AndConditions\": {},\n      \"StringCondition\": {},\n      \"HierarchyGroupCondition\": {}\n    }\n  ],\n  \"AndConditions\": {},\n  \"StringCondition\": {},\n  \"HierarchyGroupCondition\": {}\n}",
			"description": "<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support \"contains\" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>",
			"routing": {
				"send": {
					"property": "SearchCriteria",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Users"
					]
				}
			}
		},
		{
			"displayName": "POST /vocabulary-summary/{InstanceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return per page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "State",
			"type": "options",
			"default": "CREATION_IN_PROGRESS",
			"description": "The current state of the custom vocabulary.",
			"options": [
				{
					"name": "CREATION IN PROGRESS",
					"value": "CREATION_IN_PROGRESS"
				},
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "CREATION FAILED",
					"value": "CREATION_FAILED"
				},
				{
					"name": "DELETE IN PROGRESS",
					"value": "DELETE_IN_PROGRESS"
				}
			],
			"routing": {
				"send": {
					"property": "State",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Name Starts With",
			"name": "NameStartsWith",
			"type": "string",
			"default": "",
			"description": "The starting pattern of the name of the vocabulary.",
			"routing": {
				"send": {
					"property": "NameStartsWith",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "LanguageCode",
			"type": "options",
			"default": "ar-AE",
			"description": "The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href=\"https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html\">What is Amazon Transcribe?</a> ",
			"options": [
				{
					"name": "Ar AE",
					"value": "ar-AE"
				},
				{
					"name": "De CH",
					"value": "de-CH"
				},
				{
					"name": "De DE",
					"value": "de-DE"
				},
				{
					"name": "En AB",
					"value": "en-AB"
				},
				{
					"name": "En AU",
					"value": "en-AU"
				},
				{
					"name": "En GB",
					"value": "en-GB"
				},
				{
					"name": "En IE",
					"value": "en-IE"
				},
				{
					"name": "En IN",
					"value": "en-IN"
				},
				{
					"name": "En US",
					"value": "en-US"
				},
				{
					"name": "En WL",
					"value": "en-WL"
				},
				{
					"name": "Es ES",
					"value": "es-ES"
				},
				{
					"name": "Es US",
					"value": "es-US"
				},
				{
					"name": "Fr CA",
					"value": "fr-CA"
				},
				{
					"name": "Fr FR",
					"value": "fr-FR"
				},
				{
					"name": "Hi IN",
					"value": "hi-IN"
				},
				{
					"name": "It IT",
					"value": "it-IT"
				},
				{
					"name": "Ja JP",
					"value": "ja-JP"
				},
				{
					"name": "Ko KR",
					"value": "ko-KR"
				},
				{
					"name": "Pt BR",
					"value": "pt-BR"
				},
				{
					"name": "Pt PT",
					"value": "pt-PT"
				},
				{
					"name": "Zh CN",
					"value": "zh-CN"
				},
				{
					"name": "En NZ",
					"value": "en-NZ"
				},
				{
					"name": "En ZA",
					"value": "en-ZA"
				}
			],
			"routing": {
				"send": {
					"property": "LanguageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Vocabularies"
					]
				}
			}
		},
		{
			"displayName": "PUT /contact/chat",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"type": "string",
			"default": "",
			"description": "<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>",
			"routing": {
				"send": {
					"property": "ContactFlowId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "Attributes",
			"type": "json",
			"default": "{}",
			"description": "<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>",
			"routing": {
				"send": {
					"property": "Attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Participant Details",
			"name": "ParticipantDetails",
			"type": "json",
			"default": "{}",
			"description": "The customer's details.",
			"routing": {
				"send": {
					"property": "ParticipantDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Initial Message",
			"name": "InitialMessage",
			"type": "json",
			"default": "{\n  \"Content\": {}\n}",
			"description": "A chat message.",
			"routing": {
				"send": {
					"property": "InitialMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Chat Duration In Minutes",
			"name": "ChatDurationInMinutes",
			"type": "number",
			"default": 0,
			"description": "The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).",
			"routing": {
				"send": {
					"property": "ChatDurationInMinutes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Supported Messaging Content Types",
			"name": "SupportedMessagingContentTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html\">Show view</a> flow block.</p> </note>",
			"routing": {
				"send": {
					"property": "SupportedMessagingContentTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Persistent Chat",
			"name": "PersistentChat",
			"type": "json",
			"default": "{\n  \"SourceContactId\": {}\n}",
			"description": "Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html\">Enable persistent chat</a>.",
			"routing": {
				"send": {
					"property": "PersistentChat",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Related Contact Id",
			"name": "RelatedContactId",
			"type": "string",
			"default": "",
			"description": "<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>",
			"routing": {
				"send": {
					"property": "RelatedContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Chat Contact"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/start-recording",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Initial Contact Id",
			"name": "InitialContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.",
			"routing": {
				"send": {
					"property": "InitialContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Voice Recording Configuration",
			"name": "VoiceRecordingConfiguration",
			"type": "json",
			"default": "{}",
			"description": "Contains information about the recording configuration settings.",
			"routing": {
				"send": {
					"property": "VoiceRecordingConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/start-streaming",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Streaming"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Streaming"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Streaming"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Chat Streaming Configuration",
			"name": "ChatStreamingConfiguration",
			"type": "json",
			"default": "{}",
			"description": "The streaming configuration, such as the Amazon SNS streaming endpoint.",
			"routing": {
				"send": {
					"property": "ChatStreamingConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Streaming"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Streaming"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Contact Streaming"
					]
				}
			}
		},
		{
			"displayName": "PUT /contact/outbound-voice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Destination Phone Number",
			"name": "DestinationPhoneNumber",
			"type": "string",
			"default": "",
			"description": "The phone number of the customer, in E.164 format.",
			"routing": {
				"send": {
					"property": "DestinationPhoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"type": "string",
			"default": "",
			"description": "<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>",
			"routing": {
				"send": {
					"property": "ContactFlowId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Source Phone Number",
			"name": "SourcePhoneNumber",
			"type": "string",
			"default": "",
			"description": "The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.",
			"routing": {
				"send": {
					"property": "SourcePhoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"type": "string",
			"default": "",
			"description": "The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.",
			"routing": {
				"send": {
					"property": "QueueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "Attributes",
			"type": "json",
			"default": "{}",
			"description": "<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>",
			"routing": {
				"send": {
					"property": "Attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Answer Machine Detection Config",
			"name": "AnswerMachineDetectionConfig",
			"type": "json",
			"default": "{\n  \"AwaitAnswerMachinePrompt\": {}\n}",
			"description": "Configuration of the answering machine detection.",
			"routing": {
				"send": {
					"property": "AnswerMachineDetectionConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Campaign Id",
			"name": "CampaignId",
			"type": "string",
			"default": "",
			"description": "The campaign identifier of the outbound communication.",
			"routing": {
				"send": {
					"property": "CampaignId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Traffic Type",
			"name": "TrafficType",
			"type": "options",
			"default": "GENERAL",
			"description": "Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ",
			"options": [
				{
					"name": "GENERAL",
					"value": "GENERAL"
				},
				{
					"name": "CAMPAIGN",
					"value": "CAMPAIGN"
				}
			],
			"routing": {
				"send": {
					"property": "TrafficType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Outbound Voice Contact"
					]
				}
			}
		},
		{
			"displayName": "PUT /contact/task",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Previous Contact Id",
			"name": "PreviousContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the previous chat, voice, or task contact. ",
			"routing": {
				"send": {
					"property": "PreviousContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"type": "string",
			"default": "",
			"description": "<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>",
			"routing": {
				"send": {
					"property": "ContactFlowId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Attributes",
			"name": "Attributes",
			"type": "json",
			"default": "{}",
			"description": "<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>",
			"routing": {
				"send": {
					"property": "Attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of a task that is shown to an agent in the Contact Control Panel (CCP).",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "References",
			"name": "References",
			"type": "json",
			"default": "{}",
			"description": "A formatted URL that is shown to an agent in the Contact Control Panel (CCP).",
			"routing": {
				"send": {
					"property": "References",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the task that is shown to an agent in the Contact Control Panel (CCP).",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Scheduled Time",
			"name": "ScheduledTime",
			"type": "string",
			"default": "",
			"description": "The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ",
			"routing": {
				"send": {
					"property": "ScheduledTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Task Template Id",
			"name": "TaskTemplateId",
			"type": "string",
			"default": "",
			"description": "A unique identifier for the task template.",
			"routing": {
				"send": {
					"property": "TaskTemplateId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Quick Connect Id",
			"name": "QuickConnectId",
			"type": "string",
			"default": "",
			"description": "The identifier for the quick connect.",
			"routing": {
				"send": {
					"property": "QuickConnectId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Related Contact Id",
			"name": "RelatedContactId",
			"type": "string",
			"default": "",
			"description": "The contactId that is <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks\">related</a> to this contact.",
			"routing": {
				"send": {
					"property": "RelatedContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Task Contact"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The ID of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/stop-recording",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Initial Contact Id",
			"name": "InitialContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.",
			"routing": {
				"send": {
					"property": "InitialContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/stop-streaming",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Streaming"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Streaming"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Streaming"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Streaming Id",
			"name": "StreamingId",
			"type": "string",
			"default": "",
			"description": "The identifier of the streaming configuration enabled. ",
			"routing": {
				"send": {
					"property": "StreamingId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Streaming"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Contact Streaming"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/suspend-recording",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Contact Recording"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Initial Contact Id",
			"name": "InitialContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.",
			"routing": {
				"send": {
					"property": "InitialContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Suspend Contact Recording"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/transfer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact in this instance of Amazon Connect. ",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"type": "string",
			"default": "",
			"description": "The identifier for the queue.",
			"routing": {
				"send": {
					"property": "QueueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier for the user.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"type": "string",
			"default": "",
			"description": "The identifier of the flow.",
			"routing": {
				"send": {
					"property": "ContactFlowId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href=\"https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/\">Making retries safe with idempotent APIs</a>.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Contact"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{resourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the resource.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "The tag keys.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/attributes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Initial Contact Id",
			"name": "InitialContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.",
			"routing": {
				"send": {
					"property": "InitialContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Attributes"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Attributes",
			"name": "Attributes",
			"type": "json",
			"default": "{}",
			"description": "<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>",
			"routing": {
				"send": {
					"property": "Attributes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Attributes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Attributes"
					]
				}
			}
		},
		{
			"displayName": "POST /contact-flows/{InstanceId}/{ContactFlowId}/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Content"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Content"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"required": true,
			"description": "The identifier of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "The JSON string that represents flow's content. For an example, see <a href=\"https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html\">Example contact flow in Amazon Connect Flow language</a>. ",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Content"
					]
				}
			}
		},
		{
			"displayName": "POST /contact-flows/{InstanceId}/{ContactFlowId}/metadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Metadata"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Metadata"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"required": true,
			"description": "The identifier of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Metadata"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the flow.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Metadata"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the flow.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Metadata"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow State",
			"name": "ContactFlowState",
			"type": "options",
			"default": "ACTIVE",
			"description": "The state of flow.",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "ARCHIVED",
					"value": "ARCHIVED"
				}
			],
			"routing": {
				"send": {
					"property": "ContactFlowState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Content"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Content"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Module Id",
			"name": "ContactFlowModuleId",
			"required": true,
			"description": "The identifier of the flow module.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Content"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Content",
			"name": "Content",
			"type": "string",
			"default": "",
			"description": "The content of the flow module.",
			"routing": {
				"send": {
					"property": "Content",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Content"
					]
				}
			}
		},
		{
			"displayName": "POST /contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/metadata",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Metadata"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Metadata"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Module Id",
			"name": "ContactFlowModuleId",
			"required": true,
			"description": "The identifier of the flow module.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Metadata"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the flow module.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Metadata"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the flow module.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Metadata"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "State",
			"type": "options",
			"default": "ACTIVE",
			"description": "The state of flow module.",
			"options": [
				{
					"name": "ACTIVE",
					"value": "ACTIVE"
				},
				{
					"name": "ARCHIVED",
					"value": "ARCHIVED"
				}
			],
			"routing": {
				"send": {
					"property": "State",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Metadata"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Module Metadata"
					]
				}
			}
		},
		{
			"displayName": "POST /contact-flows/{InstanceId}/{ContactFlowId}/name",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Name"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Name"
					]
				}
			}
		},
		{
			"displayName": "Contact Flow Id",
			"name": "ContactFlowId",
			"required": true,
			"description": "The identifier of the flow.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the flow.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Name"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the flow.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Flow Name"
					]
				}
			}
		},
		{
			"displayName": "POST /contact/schedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Instance Id",
			"name": "InstanceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"routing": {
				"send": {
					"property": "InstanceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Contact Id",
			"name": "ContactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the contact.",
			"routing": {
				"send": {
					"property": "ContactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Schedule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Scheduled Time",
			"name": "ScheduledTime",
			"type": "string",
			"default": "",
			"description": "The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ",
			"routing": {
				"send": {
					"property": "ScheduledTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Contact Schedule"
					]
				}
			}
		},
		{
			"displayName": "PUT /contact/participant-role-config/{InstanceId}/{ContactId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant Role Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant Role Config"
					]
				}
			}
		},
		{
			"displayName": "Contact Id",
			"name": "ContactId",
			"required": true,
			"description": "The identifier of the contact in this instance of Amazon Connect. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant Role Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel Configuration",
			"name": "ChannelConfiguration",
			"type": "json",
			"default": "{\n  \"Chat\": {\n    \"ParticipantTimerConfigList\": {}\n  }\n}",
			"description": "Configuration information for the chat participant role.",
			"routing": {
				"send": {
					"property": "ChannelConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant Role Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Participant Role Config"
					]
				}
			}
		},
		{
			"displayName": "POST /queues/{InstanceId}/{QueueId}/hours-of-operation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Hours Of Operation"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Hours Of Operation Id",
			"name": "HoursOfOperationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the hours of operation.",
			"routing": {
				"send": {
					"property": "HoursOfOperationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Hours Of Operation"
					]
				}
			}
		},
		{
			"displayName": "POST /queues/{InstanceId}/{QueueId}/max-contacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Max Contacts"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Max Contacts"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Max Contacts"
					]
				}
			}
		},
		{
			"displayName": "Max Contacts",
			"name": "MaxContacts",
			"type": "number",
			"default": 0,
			"description": "The maximum number of contacts that can be in the queue before it is considered full.",
			"routing": {
				"send": {
					"property": "MaxContacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Max Contacts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Max Contacts"
					]
				}
			}
		},
		{
			"displayName": "POST /queues/{InstanceId}/{QueueId}/name",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Name"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Name"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the queue.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Name"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the queue.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Name"
					]
				}
			}
		},
		{
			"displayName": "POST /queues/{InstanceId}/{QueueId}/outbound-caller-config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Outbound Caller Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Outbound Caller Config"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Outbound Caller Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Outbound Caller Config",
			"name": "OutboundCallerConfig",
			"type": "json",
			"default": "{\n  \"OutboundCallerIdNumberId\": {},\n  \"OutboundFlowId\": {}\n}",
			"description": "The outbound caller ID name, number, and outbound whisper flow.",
			"routing": {
				"send": {
					"property": "OutboundCallerConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Outbound Caller Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Outbound Caller Config"
					]
				}
			}
		},
		{
			"displayName": "POST /queues/{InstanceId}/{QueueId}/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Status"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Status"
					]
				}
			}
		},
		{
			"displayName": "Queue Id",
			"name": "QueueId",
			"required": true,
			"description": "The identifier for the queue.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "ENABLED",
			"description": "The status of the queue.",
			"options": [
				{
					"name": "ENABLED",
					"value": "ENABLED"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Queue Status"
					]
				}
			}
		},
		{
			"displayName": "POST /quick-connects/{InstanceId}/{QuickConnectId}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Config"
					]
				}
			}
		},
		{
			"displayName": "Quick Connect Id",
			"name": "QuickConnectId",
			"required": true,
			"description": "The identifier for the quick connect.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quick Connect Config",
			"name": "QuickConnectConfig",
			"type": "json",
			"default": "{\n  \"UserConfig\": {},\n  \"QueueConfig\": {},\n  \"PhoneConfig\": {}\n}",
			"description": "Contains configuration settings for a quick connect.",
			"routing": {
				"send": {
					"property": "QuickConnectConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Config"
					]
				}
			}
		},
		{
			"displayName": "POST /quick-connects/{InstanceId}/{QuickConnectId}/name",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Name"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Name"
					]
				}
			}
		},
		{
			"displayName": "Quick Connect Id",
			"name": "QuickConnectId",
			"required": true,
			"description": "The identifier for the quick connect.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the quick connect.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Name"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the quick connect.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Quick Connect Name"
					]
				}
			}
		},
		{
			"displayName": "POST /routing-profiles/{InstanceId}/{RoutingProfileId}/concurrency",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Concurrency"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Concurrency"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Concurrency"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Media Concurrencies",
			"name": "MediaConcurrencies",
			"type": "json",
			"default": "[\n  {\n    \"Concurrency\": {},\n    \"CrossChannelBehavior\": {}\n  }\n]",
			"description": "The channels that agents can handle in the Contact Control Panel (CCP).",
			"routing": {
				"send": {
					"property": "MediaConcurrencies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Concurrency"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Concurrency"
					]
				}
			}
		},
		{
			"displayName": "POST /routing-profiles/{InstanceId}/{RoutingProfileId}/default-outbound-queue",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Default Outbound Queue"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Default Outbound Queue"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Default Outbound Queue"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Default Outbound Queue Id",
			"name": "DefaultOutboundQueueId",
			"type": "string",
			"default": "",
			"description": "The identifier for the default outbound queue.",
			"routing": {
				"send": {
					"property": "DefaultOutboundQueueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Default Outbound Queue"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Default Outbound Queue"
					]
				}
			}
		},
		{
			"displayName": "POST /routing-profiles/{InstanceId}/{RoutingProfileId}/name",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Name"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Name"
					]
				}
			}
		},
		{
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"required": true,
			"description": "The identifier of the routing profile.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Name"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the routing profile. Must not be more than 127 characters.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Name"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the routing profile. Must not be more than 250 characters.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Routing Profile Name"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{InstanceId}/{UserId}/hierarchy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy"
					]
				}
			}
		},
		{
			"displayName": "Hierarchy Group Id",
			"name": "HierarchyGroupId",
			"type": "string",
			"default": "",
			"description": "The identifier of the hierarchy group.",
			"routing": {
				"send": {
					"property": "HierarchyGroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy"
					]
				}
			}
		},
		{
			"displayName": "POST /user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}/name",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Group Name"
					]
				}
			}
		},
		{
			"displayName": "Hierarchy Group Id",
			"name": "HierarchyGroupId",
			"required": true,
			"description": "The identifier of the hierarchy group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Group Name"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Group Name"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the hierarchy group. Must not be more than 100 characters.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Group Name"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Hierarchy Group Name"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{InstanceId}/{UserId}/identity-info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Identity Info"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Identity Info"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Identity Info"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Identity Info",
			"name": "IdentityInfo",
			"type": "json",
			"default": "{\n  \"LastName\": {},\n  \"Email\": {},\n  \"SecondaryEmail\": {},\n  \"Mobile\": {}\n}",
			"description": "Contains information about the identity of a user.",
			"routing": {
				"send": {
					"property": "IdentityInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Identity Info"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Identity Info"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{InstanceId}/{UserId}/phone-config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Phone Config"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Phone Config"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Phone Config"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Phone Config",
			"name": "PhoneConfig",
			"type": "json",
			"default": "{\n  \"AutoAccept\": {},\n  \"AfterContactWorkTimeLimit\": {},\n  \"DeskPhoneNumber\": {}\n}",
			"description": "Contains information about the phone configuration settings for a user.",
			"routing": {
				"send": {
					"property": "PhoneConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Phone Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Phone Config"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{InstanceId}/{UserId}/routing-profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Routing Profile"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Routing Profile Id",
			"name": "RoutingProfileId",
			"type": "string",
			"default": "",
			"description": "The identifier of the routing profile for the user.",
			"routing": {
				"send": {
					"property": "RoutingProfileId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Routing Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /users/{InstanceId}/{UserId}/security-profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "User Id",
			"name": "UserId",
			"required": true,
			"description": "The identifier of the user account.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Instance Id",
			"name": "InstanceId",
			"required": true,
			"description": "The identifier of the Amazon Connect instance. You can <a href=\"https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html\">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Security Profiles"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Security Profile Ids",
			"name": "SecurityProfileIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of the security profiles for the user.",
			"routing": {
				"send": {
					"property": "SecurityProfileIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Security Profiles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update User Security Profiles"
					]
				}
			}
		},
];
